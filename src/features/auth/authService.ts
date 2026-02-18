import { eq } from 'drizzle-orm';
import { db } from '../../db/client';
import { users, userGoals } from '../../db/schema';
import type { User, NewUser, NewUserGoal } from '../../db/schema';
import type { UserRole } from '../../types';

export interface SignupData {
  email: string;
  name: string;
  role: UserRole;
  trainerId?: number | null;
  avatarUri?: string | null;
}

export interface TrainerSignupData extends SignupData {
  role: 'trainer';
  specialty?: string;
  bio?: string;
}

export interface IndividualSignupData extends SignupData {
  role: 'individual';
  trainerId?: number | null;
}

export interface LoginData {
  email: string;
}

export interface AuthResult {
  success: boolean;
  user?: User;
  error?: string;
}

export const authService = {
  async signup(data: SignupData): Promise<AuthResult> {
    try {
      const existingUser = await db
        .select()
        .from(users)
        .where(eq(users.email, data.email.toLowerCase().trim()))
        .limit(1);

      if (existingUser.length > 0) {
        return {
          success: false,
          error: 'An account with this email already exists',
        };
      }

      const newUser: NewUser = {
        email: data.email.toLowerCase().trim(),
        name: data.name.trim(),
        role: data.role,
        trainerId: data.trainerId ?? null,
        avatarUri: data.avatarUri ?? null,
      };

      const [user] = await db.insert(users).values(newUser).returning();

      if (data.role === 'individual') {
        const defaultGoals: NewUserGoal = {
          userId: user.id,
          dailyStepGoal: 10000,
          reminderDay: 'sunday',
          reminderTime: '09:00',
          reminderFrequency: 'weekly',
        };
        await db.insert(userGoals).values(defaultGoals);
      }

      return {
        success: true,
        user,
      };
    } catch (error) {
      console.error('Signup error:', error);
      return {
        success: false,
        error: 'Failed to create account. Please try again.',
      };
    }
  },

  async login(data: LoginData): Promise<AuthResult> {
    try {
      const [user] = await db
        .select()
        .from(users)
        .where(eq(users.email, data.email.toLowerCase().trim()))
        .limit(1);

      if (!user) {
        return {
          success: false,
          error: 'No account found with this email',
        };
      }

      return {
        success: true,
        user,
      };
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        error: 'Failed to sign in. Please try again.',
      };
    }
  },

  async getUserById(id: number): Promise<User | null> {
    try {
      const [user] = await db
        .select()
        .from(users)
        .where(eq(users.id, id))
        .limit(1);
      return user ?? null;
    } catch (error) {
      console.error('Get user error:', error);
      return null;
    }
  },

  async updateUser(id: number, data: Partial<NewUser>): Promise<AuthResult> {
    try {
      const [user] = await db
        .update(users)
        .set({
          ...data,
          updatedAt: new Date().toISOString(),
        })
        .where(eq(users.id, id))
        .returning();

      return {
        success: true,
        user,
      };
    } catch (error) {
      console.error('Update user error:', error);
      return {
        success: false,
        error: 'Failed to update profile. Please try again.',
      };
    }
  },

  async getTrainers(): Promise<User[]> {
    try {
      return await db
        .select()
        .from(users)
        .where(eq(users.role, 'trainer'));
    } catch (error) {
      console.error('Get trainers error:', error);
      return [];
    }
  },

  async getClientsByTrainer(trainerId: number): Promise<User[]> {
    try {
      return await db
        .select()
        .from(users)
        .where(eq(users.trainerId, trainerId));
    } catch (error) {
      console.error('Get clients error:', error);
      return [];
    }
  },

  validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  },

  validateName(name: string): boolean {
    return name.trim().length >= 2;
  },
};
