import type { HealthData, SleepData, MenstrualData } from '../../types';

export interface StressData {
  level: number;
  label: 'low' | 'moderate' | 'high' | 'very_high';
  heartRateVariability: number;
}

export interface DailyHealthSnapshot {
  date: Date;
  health: HealthData;
  sleep: SleepData;
  stress: StressData;
  menstrual: MenstrualData | null;
}

function seededRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff;
    return state / 0x7fffffff;
  };
}

function generateStepsForDay(dayOfWeek: number, random: () => number): number {
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
  const base = isWeekend ? 4000 : 7000;
  const variance = isWeekend ? 4000 : 5000;
  return Math.round(base + random() * variance);
}

function generateCaloriesForDay(steps: number, random: () => number): number {
  const baseFromSteps = Math.round(steps * 0.04);
  const workoutCalories = random() > 0.6 ? Math.round(150 + random() * 300) : 0;
  return baseFromSteps + workoutCalories;
}

function generateSleepForDay(random: () => number): SleepData {
  const totalHours = 5.5 + random() * 3.5;
  const deepPercent = 0.15 + random() * 0.15;
  const remPercent = 0.2 + random() * 0.1;
  const awakePercent = 0.02 + random() * 0.08;
  const lightPercent = 1 - deepPercent - remPercent - awakePercent;

  const deepSleepHours = Number((totalHours * deepPercent).toFixed(1));
  const remSleepHours = Number((totalHours * remPercent).toFixed(1));
  const lightSleepHours = Number((totalHours * lightPercent).toFixed(1));
  const awakeMinutes = Math.round(totalHours * 60 * awakePercent);

  let quality: SleepData['quality'];
  if (totalHours >= 7.5 && deepSleepHours >= 1.5) {
    quality = 'excellent';
  } else if (totalHours >= 7 && deepSleepHours >= 1) {
    quality = 'good';
  } else if (totalHours >= 6) {
    quality = 'fair';
  } else {
    quality = 'poor';
  }

  return {
    totalHours: Number(totalHours.toFixed(1)),
    deepSleepHours,
    remSleepHours,
    lightSleepHours,
    awakeMinutes,
    quality,
  };
}

function generateStressForDay(sleepQuality: SleepData['quality'], dayOfWeek: number, random: () => number): StressData {
  let baseStress = 30;
  
  if (sleepQuality === 'poor') baseStress += 25;
  else if (sleepQuality === 'fair') baseStress += 15;
  else if (sleepQuality === 'good') baseStress += 5;

  if (dayOfWeek >= 1 && dayOfWeek <= 5) baseStress += 10;

  const level = Math.min(100, Math.max(0, Math.round(baseStress + random() * 25)));

  let label: StressData['label'];
  if (level <= 25) label = 'low';
  else if (level <= 50) label = 'moderate';
  else if (level <= 75) label = 'high';
  else label = 'very_high';

  const hrv = Math.round(40 + (100 - level) * 0.6 + random() * 20);

  return { level, label, heartRateVariability: hrv };
}

function generateMenstrualForDay(
  daysSinceStart: number,
  cycleLength: number
): MenstrualData {
  const dayInCycle = (daysSinceStart % cycleLength) + 1;

  let phase: MenstrualData['phase'];
  if (dayInCycle <= 5) {
    phase = 'menstrual';
  } else if (dayInCycle <= 13) {
    phase = 'follicular';
  } else if (dayInCycle <= 16) {
    phase = 'ovulation';
  } else {
    phase = 'luteal';
  }

  return { phase, dayInCycle, cycleLength };
}

function getDateSeed(date: Date): number {
  return date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
}

export function generateDailyHealthData(
  date: Date,
  options: { includeMenstrual?: boolean; cycleStartDate?: Date; cycleLength?: number } = {}
): DailyHealthSnapshot {
  const { includeMenstrual = true, cycleLength = 28 } = options;
  
  const seed = getDateSeed(date);
  const random = seededRandom(seed);
  const dayOfWeek = date.getDay();

  const steps = generateStepsForDay(dayOfWeek, random);
  const calories = generateCaloriesForDay(steps, random);
  const activeMinutes = Math.round(steps / 100 + random() * 30);
  const distance = Number((steps * 0.0008).toFixed(2));

  const health: HealthData = { steps, calories, activeMinutes, distance };
  const sleep = generateSleepForDay(random);
  const stress = generateStressForDay(sleep.quality, dayOfWeek, random);

  let menstrual: MenstrualData | null = null;
  if (includeMenstrual) {
    const cycleStart = options.cycleStartDate || new Date('2026-01-01');
    const daysSinceStart = Math.floor(
      (date.getTime() - cycleStart.getTime()) / (1000 * 60 * 60 * 24)
    );
    menstrual = generateMenstrualForDay(daysSinceStart, cycleLength);
  }

  return { date, health, sleep, stress, menstrual };
}

export function generateHealthDataRange(
  startDate: Date,
  endDate: Date,
  options: { includeMenstrual?: boolean; cycleStartDate?: Date; cycleLength?: number } = {}
): DailyHealthSnapshot[] {
  const data: DailyHealthSnapshot[] = [];
  const current = new Date(startDate);
  current.setHours(0, 0, 0, 0);
  const end = new Date(endDate);
  end.setHours(23, 59, 59, 999);

  while (current <= end) {
    data.push(generateDailyHealthData(new Date(current), options));
    current.setDate(current.getDate() + 1);
  }

  return data;
}

export function generateTwoMonthsData(
  options: { includeMenstrual?: boolean; cycleStartDate?: Date; cycleLength?: number } = {}
): DailyHealthSnapshot[] {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 60);
  return generateHealthDataRange(startDate, endDate, options);
}

export function getWeeklyAverages(data: DailyHealthSnapshot[]): {
  avgSteps: number;
  avgCalories: number;
  avgSleepHours: number;
  avgStressLevel: number;
} {
  if (data.length === 0) {
    return { avgSteps: 0, avgCalories: 0, avgSleepHours: 0, avgStressLevel: 0 };
  }

  const totals = data.reduce(
    (acc, day) => ({
      steps: acc.steps + day.health.steps,
      calories: acc.calories + day.health.calories,
      sleepHours: acc.sleepHours + day.sleep.totalHours,
      stressLevel: acc.stressLevel + day.stress.level,
    }),
    { steps: 0, calories: 0, sleepHours: 0, stressLevel: 0 }
  );

  return {
    avgSteps: Math.round(totals.steps / data.length),
    avgCalories: Math.round(totals.calories / data.length),
    avgSleepHours: Number((totals.sleepHours / data.length).toFixed(1)),
    avgStressLevel: Math.round(totals.stressLevel / data.length),
  };
}

export function getTodayData(
  options: { includeMenstrual?: boolean } = {}
): DailyHealthSnapshot {
  return generateDailyHealthData(new Date(), options);
}

export function getYesterdayData(
  options: { includeMenstrual?: boolean } = {}
): DailyHealthSnapshot {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return generateDailyHealthData(yesterday, options);
}

export function getLastWeekData(
  options: { includeMenstrual?: boolean } = {}
): DailyHealthSnapshot[] {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 7);
  return generateHealthDataRange(startDate, endDate, options);
}
