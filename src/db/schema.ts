import { sqliteTable, text, integer, real, index } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const users = sqliteTable(
  'users',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    email: text('email').notNull().unique(),
    name: text('name').notNull(),
    role: text('role', { enum: ['individual', 'trainer'] }).notNull(),
    trainerId: integer('trainer_id').references((): ReturnType<typeof integer> => users.id),
    avatarUri: text('avatar_uri'),
    createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`),
    updatedAt: text('updated_at').default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [
    index('users_email_idx').on(table.email),
    index('users_trainer_id_idx').on(table.trainerId),
    index('users_role_idx').on(table.role),
  ]
);

export const weeklyUpdates = sqliteTable(
  'weekly_updates',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    userId: integer('user_id')
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull(),
    weekStartDate: text('week_start_date').notNull(),
    data: text('data', { mode: 'json' }).$type<WeeklyUpdateData>(),
    images: text('images', { mode: 'json' }).$type<string[]>(),
    notes: text('notes'),
    createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`),
    updatedAt: text('updated_at').default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [
    index('weekly_updates_user_id_idx').on(table.userId),
    index('weekly_updates_week_start_date_idx').on(table.weekStartDate),
    index('weekly_updates_user_week_idx').on(table.userId, table.weekStartDate),
  ]
);

export const trainerComments = sqliteTable(
  'trainer_comments',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    updateId: integer('update_id')
      .references(() => weeklyUpdates.id, { onDelete: 'cascade' })
      .notNull(),
    trainerId: integer('trainer_id')
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull(),
    comment: text('comment').notNull(),
    createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [
    index('trainer_comments_update_id_idx').on(table.updateId),
    index('trainer_comments_trainer_id_idx').on(table.trainerId),
  ]
);

export const userGoals = sqliteTable(
  'user_goals',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    userId: integer('user_id')
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull()
      .unique(),
    overarchingGoal: text('overarching_goal', {
      enum: ['weight_loss', 'activity_increase', 'bulking', 'maintenance'],
    }),
    targetWeight: real('target_weight'),
    dailyStepGoal: integer('daily_step_goal'),
    dailyCalorieGoal: integer('daily_calorie_goal'),
    weeklyWorkoutGoal: integer('weekly_workout_goal'),
    inchLossTargets: text('inch_loss_targets', { mode: 'json' }).$type<InchLossTargets>(),
    reminderDay: text('reminder_day'),
    reminderTime: text('reminder_time'),
    reminderFrequency: text('reminder_frequency', { enum: ['weekly', 'biweekly'] }),
    createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`),
    updatedAt: text('updated_at').default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [index('user_goals_user_id_idx').on(table.userId)]
);

export const progressImages = sqliteTable(
  'progress_images',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    userId: integer('user_id')
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull(),
    updateId: integer('update_id').references(() => weeklyUpdates.id, { onDelete: 'set null' }),
    imageUri: text('image_uri').notNull(),
    imageType: text('image_type', { enum: ['front', 'side', 'back', 'other'] }),
    capturedAt: text('captured_at').notNull(),
    createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [
    index('progress_images_user_id_idx').on(table.userId),
    index('progress_images_update_id_idx').on(table.updateId),
    index('progress_images_captured_at_idx').on(table.capturedAt),
  ]
);

export const widgetConfigs = sqliteTable(
  'widget_configs',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    userId: integer('user_id')
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull(),
    widgetId: text('widget_id').notNull(),
    position: integer('position').notNull(),
    size: text('size', { enum: ['half', 'full'] }).notNull(),
    isVisible: integer('is_visible', { mode: 'boolean' }).default(true),
    config: text('config', { mode: 'json' }).$type<Record<string, unknown>>(),
    createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`),
    updatedAt: text('updated_at').default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [
    index('widget_configs_user_id_idx').on(table.userId),
    index('widget_configs_user_widget_idx').on(table.userId, table.widgetId),
  ]
);

export const healthSnapshots = sqliteTable(
  'health_snapshots',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    userId: integer('user_id')
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull(),
    date: text('date').notNull(),
    steps: integer('steps'),
    caloriesBurned: integer('calories_burned'),
    caloriesConsumed: integer('calories_consumed'),
    sleepHours: real('sleep_hours'),
    sleepQuality: text('sleep_quality', { enum: ['poor', 'fair', 'good', 'excellent'] }),
    waterIntakeMl: integer('water_intake_ml'),
    activeMinutes: integer('active_minutes'),
    workoutMinutes: integer('workout_minutes'),
    heartRateAvg: integer('heart_rate_avg'),
    heartRateResting: integer('heart_rate_resting'),
    stressLevel: integer('stress_level'),
    menstrualPhase: text('menstrual_phase', {
      enum: ['menstrual', 'follicular', 'ovulation', 'luteal'],
    }),
    weight: real('weight'),
    source: text('source', { enum: ['apple_health', 'manual', 'google_fit'] }).default('manual'),
    rawData: text('raw_data', { mode: 'json' }).$type<Record<string, unknown>>(),
    createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`),
    updatedAt: text('updated_at').default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [
    index('health_snapshots_user_id_idx').on(table.userId),
    index('health_snapshots_date_idx').on(table.date),
    index('health_snapshots_user_date_idx').on(table.userId, table.date),
  ]
);

export const scheduledNotifications = sqliteTable(
  'scheduled_notifications',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    userId: integer('user_id')
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull(),
    notificationId: text('notification_id').notNull(),
    type: text('type', { enum: ['weekly_update', 'daily_reminder', 'goal_check'] }).notNull(),
    title: text('title').notNull(),
    body: text('body').notNull(),
    scheduledFor: text('scheduled_for').notNull(),
    repeatInterval: text('repeat_interval', { enum: ['daily', 'weekly', 'biweekly'] }),
    isActive: integer('is_active', { mode: 'boolean' }).default(true),
    createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`),
    updatedAt: text('updated_at').default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [
    index('scheduled_notifications_user_id_idx').on(table.userId),
    index('scheduled_notifications_type_idx').on(table.type),
    index('scheduled_notifications_notification_id_idx').on(table.notificationId),
  ]
);

export interface WeeklyUpdateData {
  weight?: number;
  steps?: number;
  calories?: number;
  sleepHours?: number;
  waterIntake?: number;
  workoutCount?: number;
  stressLevel?: number;
  menstrualPhase?: string;
  measurements?: {
    waist?: number;
    hips?: number;
    chest?: number;
    arms?: number;
    thighs?: number;
  };
}

export interface InchLossTargets {
  waist?: number;
  hips?: number;
  chest?: number;
  arms?: number;
  thighs?: number;
}

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type WeeklyUpdate = typeof weeklyUpdates.$inferSelect;
export type NewWeeklyUpdate = typeof weeklyUpdates.$inferInsert;
export type TrainerComment = typeof trainerComments.$inferSelect;
export type NewTrainerComment = typeof trainerComments.$inferInsert;
export type UserGoal = typeof userGoals.$inferSelect;
export type NewUserGoal = typeof userGoals.$inferInsert;
export type ProgressImage = typeof progressImages.$inferSelect;
export type NewProgressImage = typeof progressImages.$inferInsert;
export type WidgetConfig = typeof widgetConfigs.$inferSelect;
export type NewWidgetConfig = typeof widgetConfigs.$inferInsert;
export type HealthSnapshot = typeof healthSnapshots.$inferSelect;
export type NewHealthSnapshot = typeof healthSnapshots.$inferInsert;
export type ScheduledNotification = typeof scheduledNotifications.$inferSelect;
export type NewScheduledNotification = typeof scheduledNotifications.$inferInsert;
