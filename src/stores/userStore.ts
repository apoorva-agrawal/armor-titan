import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { User, UserGoal } from '../db/schema';
import type { UserRole } from '../types';

interface UserState {
  user: User | null;
  goals: UserGoal | null;
  isAuthenticated: boolean;
  isOnboarded: boolean;

  setUser: (user: User | null) => void;
  setGoals: (goals: UserGoal | null) => void;
  setOnboarded: (value: boolean) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      goals: null,
      isAuthenticated: false,
      isOnboarded: false,

      setUser: (user) =>
        set({
          user,
          isAuthenticated: user !== null,
        }),

      setGoals: (goals) => set({ goals }),

      setOnboarded: (value) => set({ isOnboarded: value }),

      logout: () =>
        set({
          user: null,
          goals: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
