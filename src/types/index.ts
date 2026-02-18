export type UserRole = 'individual' | 'trainer';

export type GoalType = 'weight_loss' | 'activity_increase' | 'bulking' | 'maintenance';

export type ReminderFrequency = 'weekly' | 'biweekly';

export type WidgetSize = 'half' | 'full';

export type WidgetCategory = 'activity' | 'recovery' | 'wellness' | 'health' | 'journal';

export interface WidgetDefinition {
  id: string;
  name: string;
  category: WidgetCategory;
  defaultSize: WidgetSize;
  pinned?: boolean;
}

export interface HealthData {
  steps: number;
  calories: number;
  activeMinutes: number;
  distance: number;
}

export interface SleepData {
  totalHours: number;
  deepSleepHours: number;
  remSleepHours: number;
  lightSleepHours: number;
  awakeMinutes: number;
  quality: 'poor' | 'fair' | 'good' | 'excellent';
}

export interface Workout {
  id: string;
  type: string;
  duration: number;
  calories: number;
  startTime: Date;
  endTime: Date;
}

export interface MenstrualData {
  phase: 'menstrual' | 'follicular' | 'ovulation' | 'luteal';
  dayInCycle: number;
  cycleLength: number;
}

export interface Measurements {
  waist?: number;
  hips?: number;
  chest?: number;
  arms?: number;
  thighs?: number;
}
