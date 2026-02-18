import { drizzle } from 'drizzle-orm/expo-sqlite';
import { openDatabaseSync, type SQLiteDatabase } from 'expo-sqlite';
import * as schema from './schema';

const DATABASE_NAME = 'armor-titan.db';

let expoDb: SQLiteDatabase | null = null;
let drizzleDb: ReturnType<typeof drizzle> | null = null;

function initializeDatabase() {
  if (!expoDb) {
    expoDb = openDatabaseSync(DATABASE_NAME, {
      enableChangeListener: true,
    });
  }
  if (!drizzleDb) {
    drizzleDb = drizzle(expoDb, { schema });
  }
  return { expoDb, drizzleDb };
}

export const getDatabase = (): SQLiteDatabase => {
  const { expoDb } = initializeDatabase();
  return expoDb;
};

export const db = new Proxy({} as ReturnType<typeof drizzle>, {
  get(_, prop) {
    const { drizzleDb } = initializeDatabase();
    return (drizzleDb as any)[prop];
  },
});

export { schema };
