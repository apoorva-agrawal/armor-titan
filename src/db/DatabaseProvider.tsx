import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { db } from './client';
import { useDatabaseMigrations, runMigrations } from './migrations';

interface DatabaseContextValue {
  isReady: boolean;
  isLoading: boolean;
  error: Error | null;
  db: typeof db;
  reinitialize: () => Promise<void>;
}

const DatabaseContext = createContext<DatabaseContextValue | null>(null);

interface DatabaseProviderProps {
  children: React.ReactNode;
  onReady?: () => void;
  onError?: (error: Error) => void;
  useDrizzleMigrations?: boolean;
}

export function DatabaseProvider({
  children,
  onReady,
  onError,
  useDrizzleMigrations = false,
}: DatabaseProviderProps) {
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const drizzleMigrations = useDrizzleMigrations ? useDatabaseMigrations() : null;

  const initialize = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      await runMigrations();
      setIsReady(true);
      onReady?.();
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Database initialization failed');
      setError(error);
      onError?.(error);
    } finally {
      setIsLoading(false);
    }
  }, [onReady, onError]);

  useEffect(() => {
    if (useDrizzleMigrations && drizzleMigrations) {
      if (drizzleMigrations.success) {
        setIsReady(true);
        setIsLoading(false);
        onReady?.();
      } else if (drizzleMigrations.error) {
        setError(drizzleMigrations.error);
        setIsLoading(false);
        onError?.(drizzleMigrations.error);
      }
    } else {
      initialize();
    }
  }, [initialize, useDrizzleMigrations, drizzleMigrations, onReady, onError]);

  const value: DatabaseContextValue = {
    isReady,
    isLoading,
    error,
    db,
    reinitialize: initialize,
  };

  return <DatabaseContext.Provider value={value}>{children}</DatabaseContext.Provider>;
}

export function useDatabase(): DatabaseContextValue {
  const context = useContext(DatabaseContext);

  if (!context) {
    throw new Error('useDatabase must be used within a DatabaseProvider');
  }

  return context;
}

export function useDatabaseReady(): boolean {
  const { isReady } = useDatabase();
  return isReady;
}
