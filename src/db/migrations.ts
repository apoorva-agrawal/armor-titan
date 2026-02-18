import { sql } from 'drizzle-orm';
import { db, getDatabase } from './client';
import * as schema from './schema';

export function useDatabaseMigrations() {
  return { success: true, error: null };
}

export async function runMigrations(): Promise<void> {
  const expoDb = getDatabase();

  expoDb.execSync('PRAGMA foreign_keys = ON;');

  expoDb.execSync(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      trainer_id INTEGER REFERENCES users(id),
      avatar_uri TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS users_email_idx ON users(email);
    CREATE INDEX IF NOT EXISTS users_trainer_id_idx ON users(trainer_id);
    CREATE INDEX IF NOT EXISTS users_role_idx ON users(role);

    CREATE TABLE IF NOT EXISTS weekly_updates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      week_start_date TEXT NOT NULL,
      data TEXT,
      images TEXT,
      notes TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS weekly_updates_user_id_idx ON weekly_updates(user_id);
    CREATE INDEX IF NOT EXISTS weekly_updates_week_start_date_idx ON weekly_updates(week_start_date);
    CREATE INDEX IF NOT EXISTS weekly_updates_user_week_idx ON weekly_updates(user_id, week_start_date);

    CREATE TABLE IF NOT EXISTS trainer_comments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      update_id INTEGER NOT NULL REFERENCES weekly_updates(id) ON DELETE CASCADE,
      trainer_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      comment TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS trainer_comments_update_id_idx ON trainer_comments(update_id);
    CREATE INDEX IF NOT EXISTS trainer_comments_trainer_id_idx ON trainer_comments(trainer_id);

    CREATE TABLE IF NOT EXISTS user_goals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
      overarching_goal TEXT,
      target_weight REAL,
      daily_step_goal INTEGER,
      daily_calorie_goal INTEGER,
      weekly_workout_goal INTEGER,
      inch_loss_targets TEXT,
      reminder_day TEXT,
      reminder_time TEXT,
      reminder_frequency TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS user_goals_user_id_idx ON user_goals(user_id);

    CREATE TABLE IF NOT EXISTS progress_images (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      update_id INTEGER REFERENCES weekly_updates(id) ON DELETE SET NULL,
      image_uri TEXT NOT NULL,
      image_type TEXT,
      captured_at TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS progress_images_user_id_idx ON progress_images(user_id);
    CREATE INDEX IF NOT EXISTS progress_images_update_id_idx ON progress_images(update_id);
    CREATE INDEX IF NOT EXISTS progress_images_captured_at_idx ON progress_images(captured_at);

    CREATE TABLE IF NOT EXISTS widget_configs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      widget_id TEXT NOT NULL,
      position INTEGER NOT NULL,
      size TEXT NOT NULL,
      is_visible INTEGER DEFAULT 1,
      config TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS widget_configs_user_id_idx ON widget_configs(user_id);
    CREATE INDEX IF NOT EXISTS widget_configs_user_widget_idx ON widget_configs(user_id, widget_id);

    CREATE TABLE IF NOT EXISTS health_snapshots (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      date TEXT NOT NULL,
      steps INTEGER,
      calories_burned INTEGER,
      calories_consumed INTEGER,
      sleep_hours REAL,
      sleep_quality TEXT,
      water_intake_ml INTEGER,
      active_minutes INTEGER,
      workout_minutes INTEGER,
      heart_rate_avg INTEGER,
      heart_rate_resting INTEGER,
      stress_level INTEGER,
      menstrual_phase TEXT,
      weight REAL,
      source TEXT DEFAULT 'manual',
      raw_data TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS health_snapshots_user_id_idx ON health_snapshots(user_id);
    CREATE INDEX IF NOT EXISTS health_snapshots_date_idx ON health_snapshots(date);
    CREATE INDEX IF NOT EXISTS health_snapshots_user_date_idx ON health_snapshots(user_id, date);

    CREATE TABLE IF NOT EXISTS scheduled_notifications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      notification_id TEXT NOT NULL,
      type TEXT NOT NULL,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      scheduled_for TEXT NOT NULL,
      repeat_interval TEXT,
      is_active INTEGER DEFAULT 1,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS scheduled_notifications_user_id_idx ON scheduled_notifications(user_id);
    CREATE INDEX IF NOT EXISTS scheduled_notifications_type_idx ON scheduled_notifications(type);
    CREATE INDEX IF NOT EXISTS scheduled_notifications_notification_id_idx ON scheduled_notifications(notification_id);
  `);
}

export async function resetDatabase(): Promise<void> {
  const expoDb = getDatabase();

  expoDb.execSync(`
    DROP TABLE IF EXISTS scheduled_notifications;
    DROP TABLE IF EXISTS health_snapshots;
    DROP TABLE IF EXISTS widget_configs;
    DROP TABLE IF EXISTS progress_images;
    DROP TABLE IF EXISTS user_goals;
    DROP TABLE IF EXISTS trainer_comments;
    DROP TABLE IF EXISTS weekly_updates;
    DROP TABLE IF EXISTS users;
  `);

  await runMigrations();
}

export async function isDatabaseInitialized(): Promise<boolean> {
  try {
    const result = await db.select({ count: sql<number>`count(*)` }).from(schema.users);
    return true;
  } catch {
    return false;
  }
}
