export { healthService } from './healthService';
export type * from './types';

export {
  generateDailyHealthData,
  generateHealthDataRange,
  generateTwoMonthsData,
  getWeeklyAverages,
  getTodayData,
  getYesterdayData,
  getLastWeekData,
} from './dummyData';

export type { StressData, DailyHealthSnapshot } from './dummyData';
