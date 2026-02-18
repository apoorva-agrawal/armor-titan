import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export interface NotificationService {
  requestPermissions(): Promise<boolean>;
  scheduleUpdateReminder(day: string, time: string): Promise<string>;
  cancelReminder(id: string): Promise<void>;
  cancelAllReminders(): Promise<void>;
  sendLocalNotification(title: string, body: string): Promise<void>;
}

class NotificationServiceImpl implements NotificationService {
  async requestPermissions(): Promise<boolean> {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    return finalStatus === 'granted';
  }

  async scheduleUpdateReminder(day: string, time: string): Promise<string> {
    const [hours, minutes] = time.split(':').map(Number);
    const weekday = this.dayToWeekday(day);

    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Weekly Update Reminder',
        body: "Time to log your weekly progress! How's your fitness journey going?",
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
        weekday,
        hour: hours,
        minute: minutes,
      },
    });

    return id;
  }

  async cancelReminder(id: string): Promise<void> {
    await Notifications.cancelScheduledNotificationAsync(id);
  }

  async cancelAllReminders(): Promise<void> {
    await Notifications.cancelAllScheduledNotificationsAsync();
  }

  async sendLocalNotification(title: string, body: string): Promise<void> {
    await Notifications.scheduleNotificationAsync({
      content: { title, body, sound: true },
      trigger: null,
    });
  }

  private dayToWeekday(day: string): number {
    const days: Record<string, number> = {
      sunday: 1,
      monday: 2,
      tuesday: 3,
      wednesday: 4,
      thursday: 5,
      friday: 6,
      saturday: 7,
    };
    return days[day.toLowerCase()] || 1;
  }
}

export const notificationService = new NotificationServiceImpl();
