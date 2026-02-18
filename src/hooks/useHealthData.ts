import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { healthService } from '../services/health';
import {
  getTodayData,
  getYesterdayData,
  getLastWeekData,
  getWeeklyAverages,
  generateHealthDataRange,
} from '../services/health/dummyData';
import type { DailyHealthSnapshot } from '../services/health/dummyData';
import type { WidgetData } from '../components/widgets';

export function useHealthData(date: Date) {
  return useQuery({
    queryKey: ['healthData', date.toISOString().split('T')[0]],
    queryFn: () => healthService.getDailyHealthData(date),
    staleTime: 1000 * 60 * 5,
  });
}

export function useWeeklyHealthData(weekStartDate: Date) {
  return useQuery({
    queryKey: ['weeklyHealthData', weekStartDate.toISOString().split('T')[0]],
    queryFn: () => healthService.getWeeklyHealthData(weekStartDate),
    staleTime: 1000 * 60 * 15,
  });
}

export interface WidgetHealthDataOptions {
  includeMenstrual?: boolean;
}

export function useWidgetHealthData(options: WidgetHealthDataOptions = {}) {
  const { includeMenstrual = true } = options;

  return useQuery<WidgetData>({
    queryKey: ['widgetHealthData', includeMenstrual],
    queryFn: async () => {
      const today = getTodayData({ includeMenstrual });
      const yesterday = getYesterdayData({ includeMenstrual });
      const lastWeek = getLastWeekData({ includeMenstrual });
      const weeklyAverage = getWeeklyAverages(lastWeek);

      return {
        today,
        yesterday,
        weeklyAverage,
      };
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function useDailyHealthSnapshot(date: Date, options: { includeMenstrual?: boolean } = {}) {
  const { includeMenstrual = true } = options;
  const dateKey = date.toISOString().split('T')[0];

  return useQuery<DailyHealthSnapshot>({
    queryKey: ['dailyHealthSnapshot', dateKey, includeMenstrual],
    queryFn: async () => {
      const { generateDailyHealthData } = await import('../services/health/dummyData');
      return generateDailyHealthData(date, { includeMenstrual });
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function useHealthDataRange(
  startDate: Date,
  endDate: Date,
  options: { includeMenstrual?: boolean } = {}
) {
  const { includeMenstrual = true } = options;
  const startKey = startDate.toISOString().split('T')[0];
  const endKey = endDate.toISOString().split('T')[0];

  return useQuery<DailyHealthSnapshot[]>({
    queryKey: ['healthDataRange', startKey, endKey, includeMenstrual],
    queryFn: async () => {
      return generateHealthDataRange(startDate, endDate, { includeMenstrual });
    },
    staleTime: 1000 * 60 * 15,
  });
}

export function useTwoMonthsHealthData(options: { includeMenstrual?: boolean } = {}) {
  const { includeMenstrual = true } = options;

  const dateRange = useMemo(() => {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 60);
    return { startDate, endDate };
  }, []);

  return useQuery<DailyHealthSnapshot[]>({
    queryKey: ['twoMonthsHealthData', includeMenstrual],
    queryFn: async () => {
      return generateHealthDataRange(dateRange.startDate, dateRange.endDate, { includeMenstrual });
    },
    staleTime: 1000 * 60 * 30,
  });
}
