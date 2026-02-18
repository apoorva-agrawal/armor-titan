import type { WidgetDefinition, WidgetCategory, WidgetSize } from '../../../types';

export const widgetRegistry: Record<string, WidgetDefinition> = {
  weeklyUpdate: {
    id: 'weeklyUpdate',
    name: 'Weekly Update',
    category: 'journal',
    defaultSize: 'full',
    pinned: true,
  },
  steps: {
    id: 'steps',
    name: 'Steps',
    category: 'activity',
    defaultSize: 'half',
  },
  calories: {
    id: 'calories',
    name: 'Calories',
    category: 'activity',
    defaultSize: 'half',
  },
  sleep: {
    id: 'sleep',
    name: 'Sleep',
    category: 'recovery',
    defaultSize: 'full',
  },
  stress: {
    id: 'stress',
    name: 'Stress Level',
    category: 'wellness',
    defaultSize: 'half',
  },
  menstrual: {
    id: 'menstrual',
    name: 'Menstrual Cycle',
    category: 'health',
    defaultSize: 'full',
  },
  water: {
    id: 'water',
    name: 'Water Intake',
    category: 'wellness',
    defaultSize: 'half',
  },
  workouts: {
    id: 'workouts',
    name: 'Workouts',
    category: 'activity',
    defaultSize: 'half',
  },
  weight: {
    id: 'weight',
    name: 'Weight',
    category: 'health',
    defaultSize: 'half',
  },
};

export function getWidgetsByCategory(category: WidgetCategory): WidgetDefinition[] {
  return Object.values(widgetRegistry).filter((w) => w.category === category);
}

export function getAvailableWidgets(): WidgetDefinition[] {
  return Object.values(widgetRegistry);
}
