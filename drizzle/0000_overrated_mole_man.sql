CREATE TABLE `health_snapshots` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`user_id` integer NOT NULL,
	`date` text NOT NULL,
	`steps` integer,
	`calories_burned` integer,
	`calories_consumed` integer,
	`sleep_hours` real,
	`sleep_quality` text,
	`water_intake_ml` integer,
	`active_minutes` integer,
	`workout_minutes` integer,
	`heart_rate_avg` integer,
	`heart_rate_resting` integer,
	`stress_level` integer,
	`menstrual_phase` text,
	`weight` real,
	`source` text DEFAULT 'manual',
	`raw_data` text,
	`created_at` text DEFAULT CURRENT_TIMESTAMP,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `health_snapshots_user_id_idx` ON `health_snapshots` (`user_id`);--> statement-breakpoint
CREATE INDEX `health_snapshots_date_idx` ON `health_snapshots` (`date`);--> statement-breakpoint
CREATE INDEX `health_snapshots_user_date_idx` ON `health_snapshots` (`user_id`,`date`);--> statement-breakpoint
CREATE TABLE `progress_images` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`user_id` integer NOT NULL,
	`update_id` integer,
	`image_uri` text NOT NULL,
	`image_type` text,
	`captured_at` text NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`update_id`) REFERENCES `weekly_updates`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `progress_images_user_id_idx` ON `progress_images` (`user_id`);--> statement-breakpoint
CREATE INDEX `progress_images_update_id_idx` ON `progress_images` (`update_id`);--> statement-breakpoint
CREATE INDEX `progress_images_captured_at_idx` ON `progress_images` (`captured_at`);--> statement-breakpoint
CREATE TABLE `scheduled_notifications` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`user_id` integer NOT NULL,
	`notification_id` text NOT NULL,
	`type` text NOT NULL,
	`title` text NOT NULL,
	`body` text NOT NULL,
	`scheduled_for` text NOT NULL,
	`repeat_interval` text,
	`is_active` integer DEFAULT true,
	`created_at` text DEFAULT CURRENT_TIMESTAMP,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `scheduled_notifications_user_id_idx` ON `scheduled_notifications` (`user_id`);--> statement-breakpoint
CREATE INDEX `scheduled_notifications_type_idx` ON `scheduled_notifications` (`type`);--> statement-breakpoint
CREATE INDEX `scheduled_notifications_notification_id_idx` ON `scheduled_notifications` (`notification_id`);--> statement-breakpoint
CREATE TABLE `trainer_comments` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`update_id` integer NOT NULL,
	`trainer_id` integer NOT NULL,
	`comment` text NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP,
	FOREIGN KEY (`update_id`) REFERENCES `weekly_updates`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`trainer_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `trainer_comments_update_id_idx` ON `trainer_comments` (`update_id`);--> statement-breakpoint
CREATE INDEX `trainer_comments_trainer_id_idx` ON `trainer_comments` (`trainer_id`);--> statement-breakpoint
CREATE TABLE `user_goals` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`user_id` integer NOT NULL,
	`overarching_goal` text,
	`target_weight` real,
	`daily_step_goal` integer,
	`daily_calorie_goal` integer,
	`weekly_workout_goal` integer,
	`inch_loss_targets` text,
	`reminder_day` text,
	`reminder_time` text,
	`reminder_frequency` text,
	`created_at` text DEFAULT CURRENT_TIMESTAMP,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `user_goals_user_id_unique` ON `user_goals` (`user_id`);--> statement-breakpoint
CREATE INDEX `user_goals_user_id_idx` ON `user_goals` (`user_id`);--> statement-breakpoint
CREATE TABLE `users` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`email` text NOT NULL,
	`name` text NOT NULL,
	`role` text NOT NULL,
	`trainer_id` integer,
	`avatar_uri` text,
	`created_at` text DEFAULT CURRENT_TIMESTAMP,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP,
	FOREIGN KEY (`trainer_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `users_email_unique` ON `users` (`email`);--> statement-breakpoint
CREATE INDEX `users_email_idx` ON `users` (`email`);--> statement-breakpoint
CREATE INDEX `users_trainer_id_idx` ON `users` (`trainer_id`);--> statement-breakpoint
CREATE INDEX `users_role_idx` ON `users` (`role`);--> statement-breakpoint
CREATE TABLE `weekly_updates` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`user_id` integer NOT NULL,
	`week_start_date` text NOT NULL,
	`data` text,
	`images` text,
	`notes` text,
	`created_at` text DEFAULT CURRENT_TIMESTAMP,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `weekly_updates_user_id_idx` ON `weekly_updates` (`user_id`);--> statement-breakpoint
CREATE INDEX `weekly_updates_week_start_date_idx` ON `weekly_updates` (`week_start_date`);--> statement-breakpoint
CREATE INDEX `weekly_updates_user_week_idx` ON `weekly_updates` (`user_id`,`week_start_date`);--> statement-breakpoint
CREATE TABLE `widget_configs` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`user_id` integer NOT NULL,
	`widget_id` text NOT NULL,
	`position` integer NOT NULL,
	`size` text NOT NULL,
	`is_visible` integer DEFAULT true,
	`config` text,
	`created_at` text DEFAULT CURRENT_TIMESTAMP,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `widget_configs_user_id_idx` ON `widget_configs` (`user_id`);--> statement-breakpoint
CREATE INDEX `widget_configs_user_widget_idx` ON `widget_configs` (`user_id`,`widget_id`);