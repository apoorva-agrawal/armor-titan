import React from 'react';
import { StepsWidget } from './StepsWidget';
import { CaloriesWidget } from './CaloriesWidget';
import { SleepWidget } from './SleepWidget';
import { StressWidget } from './StressWidget';
import { MenstrualWidget } from './MenstrualWidget';
import type { WidgetSize, SleepData, MenstrualData } from '../../types';
import type { StressData, DailyHealthSnapshot } from '../../services/health/dummyData';

export interface WidgetData {
  today: DailyHealthSnapshot;
  yesterday: DailyHealthSnapshot;
  weeklyAverage?: {
    avgSteps: number;
    avgCalories: number;
    avgSleepHours: number;
    avgStressLevel: number;
  };
}

interface WidgetRendererProps {
  widgetId: string;
  size: WidgetSize;
  data: WidgetData;
  goals?: {
    steps?: number;
    calories?: number;
    sleepHours?: number;
  };
  showMenstrual?: boolean;
}

export function WidgetRenderer({
  widgetId,
  size,
  data,
  goals = {},
  showMenstrual = true,
}: WidgetRendererProps) {
  const { today, yesterday, weeklyAverage } = data;
  const { steps: stepsGoal = 10000, calories: caloriesGoal = 500, sleepHours: sleepGoal = 8 } = goals;

  switch (widgetId) {
    case 'steps':
      return (
        <StepsWidget
          steps={today.health.steps}
          goal={stepsGoal}
          yesterdaySteps={yesterday.health.steps}
          weeklyAverage={weeklyAverage?.avgSteps}
          size={size}
        />
      );

    case 'calories':
      return (
        <CaloriesWidget
          calories={today.health.calories}
          goal={caloriesGoal}
          activeMinutes={today.health.activeMinutes}
          yesterdayCalories={yesterday.health.calories}
          size={size}
        />
      );

    case 'sleep':
      return (
        <SleepWidget
          sleep={today.sleep}
          goal={sleepGoal}
          yesterdaySleep={yesterday.sleep}
          size={size}
        />
      );

    case 'stress':
      return (
        <StressWidget
          stress={today.stress}
          yesterdayStress={yesterday.stress}
          size={size}
        />
      );

    case 'menstrual':
      if (!showMenstrual || !today.menstrual) {
        return null;
      }
      return (
        <MenstrualWidget
          menstrual={today.menstrual}
          size={size}
        />
      );

    default:
      return null;
  }
}
