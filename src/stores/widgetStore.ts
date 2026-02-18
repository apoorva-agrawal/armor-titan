import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { WidgetSize, WidgetCategory } from '../types';

export interface WidgetConfig {
  id: string;
  widgetId: string;
  position: number;
  size: WidgetSize;
  isVisible: boolean;
}

interface WidgetState {
  layout: WidgetConfig[];
  availableWidgets: string[];
  isEditMode: boolean;

  setLayout: (layout: WidgetConfig[]) => void;
  addWidget: (widgetId: string) => void;
  removeWidget: (widgetId: string) => void;
  reorderWidgets: (fromIndex: number, toIndex: number) => void;
  toggleWidgetSize: (widgetId: string) => void;
  setEditMode: (value: boolean) => void;
  resetToDefault: () => void;
}

const DEFAULT_WIDGETS: WidgetConfig[] = [
  { id: '1', widgetId: 'weeklyUpdate', position: 0, size: 'full', isVisible: true },
  { id: '2', widgetId: 'steps', position: 1, size: 'half', isVisible: true },
  { id: '3', widgetId: 'calories', position: 2, size: 'half', isVisible: true },
  { id: '4', widgetId: 'sleep', position: 3, size: 'full', isVisible: true },
  { id: '5', widgetId: 'stress', position: 4, size: 'half', isVisible: true },
  { id: '6', widgetId: 'menstrual', position: 5, size: 'full', isVisible: true },
];

const ALL_WIDGETS = [
  'weeklyUpdate',
  'steps',
  'calories',
  'sleep',
  'stress',
  'menstrual',
  'water',
  'workouts',
  'weight',
];

export const useWidgetStore = create<WidgetState>()(
  persist(
    (set, get) => ({
      layout: DEFAULT_WIDGETS,
      availableWidgets: ALL_WIDGETS.filter(
        (w) => !DEFAULT_WIDGETS.some((dw) => dw.widgetId === w)
      ),
      isEditMode: false,

      setLayout: (layout) => set({ layout }),

      addWidget: (widgetId) => {
        const { layout, availableWidgets } = get();
        if (availableWidgets.includes(widgetId)) {
          const newWidget: WidgetConfig = {
            id: Date.now().toString(),
            widgetId,
            position: layout.length,
            size: 'half',
            isVisible: true,
          };
          set({
            layout: [...layout, newWidget],
            availableWidgets: availableWidgets.filter((w) => w !== widgetId),
          });
        }
      },

      removeWidget: (widgetId) => {
        const { layout, availableWidgets } = get();
        const widget = layout.find((w) => w.widgetId === widgetId);
        if (widget && widgetId !== 'weeklyUpdate') {
          set({
            layout: layout
              .filter((w) => w.widgetId !== widgetId)
              .map((w, i) => ({ ...w, position: i })),
            availableWidgets: [...availableWidgets, widgetId],
          });
        }
      },

      reorderWidgets: (fromIndex, toIndex) => {
        const { layout } = get();
        const newLayout = [...layout];
        const [removed] = newLayout.splice(fromIndex, 1);
        newLayout.splice(toIndex, 0, removed);
        set({
          layout: newLayout.map((w, i) => ({ ...w, position: i })),
        });
      },

      toggleWidgetSize: (widgetId) => {
        const { layout } = get();
        set({
          layout: layout.map((w) =>
            w.widgetId === widgetId
              ? { ...w, size: w.size === 'half' ? 'full' : 'half' }
              : w
          ),
        });
      },

      setEditMode: (value) => set({ isEditMode: value }),

      resetToDefault: () =>
        set({
          layout: DEFAULT_WIDGETS,
          availableWidgets: ALL_WIDGETS.filter(
            (w) => !DEFAULT_WIDGETS.some((dw) => dw.widgetId === w)
          ),
        }),
    }),
    {
      name: 'widget-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
