import type { HealthData, SleepData, Workout, MenstrualData } from '../../types';

export interface HealthService {
  requestPermissions(): Promise<boolean>;
  getSteps(startDate: Date, endDate: Date): Promise<number>;
  getCaloriesBurned(startDate: Date, endDate: Date): Promise<number>;
  getActiveMinutes(startDate: Date, endDate: Date): Promise<number>;
  getDistance(startDate: Date, endDate: Date): Promise<number>;
  getSleepAnalysis(date: Date): Promise<SleepData | null>;
  getWorkouts(startDate: Date, endDate: Date): Promise<Workout[]>;
  getMenstrualData(date: Date): Promise<MenstrualData | null>;
  getDailyHealthData(date: Date): Promise<HealthData>;
  getWeeklyHealthData(weekStartDate: Date): Promise<HealthData[]>;
}

export interface HealthPermissions {
  steps: boolean;
  calories: boolean;
  sleep: boolean;
  workouts: boolean;
  menstrual: boolean;
}
