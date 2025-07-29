import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import { Achievement, StreakData } from '../types';

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export interface NotificationData {
  id: string;
  title: string;
  body: string;
  data?: Record<string, unknown>;
  trigger?: Notifications.NotificationTriggerInput;
}

class NotificationService {
  private expoPushToken: string | null = null;

  // Initialize notifications
  async initialize(): Promise<void> {
    try {
      // Request permissions
      const { status: existingStatus } =
        await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== 'granted') {
        console.log('Failed to get push token for push notification!');
        return;
      }

      // Get push token
      if (Device.isDevice) {
        const token = await Notifications.getExpoPushTokenAsync({
          projectId: 'your-project-id', // Replace with your Expo project ID
        });
        this.expoPushToken = token.data;
        console.log('Push token:', this.expoPushToken);
      } else {
        console.log('Must use physical device for Push Notifications');
      }

      // Set up notification categories
      await this.setupNotificationCategories();
    } catch (error) {
      console.error('Error initializing notifications:', error);
    }
  }

  // Set up notification categories for different types
  private async setupNotificationCategories(): Promise<void> {
    if (Platform.OS === 'ios') {
      await Notifications.setNotificationCategoryAsync('achievement', [
        {
          identifier: 'view',
          buttonTitle: 'View Achievement',
          options: {
            isDestructive: false,
            isAuthenticationRequired: false,
          },
        },
        {
          identifier: 'dismiss',
          buttonTitle: 'Dismiss',
          options: {
            isDestructive: true,
            isAuthenticationRequired: false,
          },
        },
      ]);

      await Notifications.setNotificationCategoryAsync('streak', [
        {
          identifier: 'continue',
          buttonTitle: 'Continue Streak',
          options: {
            isDestructive: false,
            isAuthenticationRequired: false,
          },
        },
      ]);

      await Notifications.setNotificationCategoryAsync('reminder', [
        {
          identifier: 'complete',
          buttonTitle: 'Complete Task',
          options: {
            isDestructive: false,
            isAuthenticationRequired: false,
          },
        },
        {
          identifier: 'snooze',
          buttonTitle: 'Snooze',
          options: {
            isDestructive: false,
            isAuthenticationRequired: false,
          },
        },
      ]);
    }
  }

  // Send local notification
  async sendLocalNotification(notification: NotificationData): Promise<string> {
    try {
      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: notification.title,
          body: notification.body,
          data: notification.data || {},
          sound: 'default',
          priority: Notifications.AndroidNotificationPriority.HIGH,
        },
        trigger: notification.trigger || null,
      });
      return notificationId;
    } catch (error) {
      console.error('Error sending local notification:', error);
      throw error;
    }
  }

  // Send achievement notification
  async sendAchievementNotification(achievement: Achievement): Promise<string> {
    const messages = {
      bronze: [
        "🎉 You've earned your first achievement!",
        '🏆 Great start! Your first milestone unlocked!',
        '⭐ A new achievement awaits you!',
      ],
      silver: [
        "🌟 Silver achievement unlocked! You're making progress!",
        "💫 Impressive! You've reached a new level!",
        '✨ Silver milestone achieved! Keep it up!',
      ],
      gold: [
        "🥇 Gold achievement! You're on fire!",
        '🔥 Outstanding! Gold level unlocked!',
        '💎 Exceptional progress! Gold milestone reached!',
      ],
      platinum: [
        "💎 Platinum achievement! You're unstoppable!",
        '👑 Legendary! Platinum milestone unlocked!',
        "🌟 Phenomenal! You've reached platinum status!",
      ],
      special: [
        "🎊 Special achievement unlocked! You're unique!",
        "⭐ Exclusive milestone! You're one of a kind!",
        "🏅 Special recognition! You've done something extraordinary!",
      ],
    };

    const typeMessages = messages[achievement.type] || messages.bronze;
    const randomMessage =
      typeMessages[Math.floor(Math.random() * typeMessages.length)];

    return this.sendLocalNotification({
      id: `achievement-${achievement.id}`,
      title: `🏆 ${achievement.title}`,
      body: randomMessage,
      data: {
        type: 'achievement',
        achievementId: achievement.id,
        achievementType: achievement.type,
      },
      trigger: null, // Send immediately
    });
  }

  // Send streak notification
  async sendStreakNotification(streakData: StreakData): Promise<string> {
    const { currentStreak, longestStreak } = streakData;

    let title: string;
    let body: string;

    if (currentStreak === 1) {
      title = '🔥 Streak Started!';
      body = "Great job! You've started a new streak. Keep it going!";
    } else if (currentStreak === 3) {
      title = '🔥 3-Day Streak!';
      body = "Amazing! You've maintained a 3-day streak. Consistency is key!";
    } else if (currentStreak === 7) {
      title = '🔥 Week Warrior!';
      body =
        "Incredible! You've maintained a 7-day streak. You're unstoppable!";
    } else if (currentStreak === 14) {
      title = '🔥 Two Week Master!';
      body =
        "Outstanding! You've maintained a 14-day streak. You're a true champion!";
    } else if (currentStreak === 30) {
      title = '🔥 Monthly Legend!';
      body =
        "Legendary! You've maintained a 30-day streak. You're absolutely incredible!";
    } else if (currentStreak > longestStreak) {
      title = '🔥 New Record!';
      body = `Congratulations! You've broken your previous record of ${longestStreak} days!`;
    } else {
      title = '🔥 Streak Continues!';
      body = `Keep it up! You're on a ${currentStreak}-day streak. Don't break the chain!`;
    }

    return this.sendLocalNotification({
      id: `streak-${currentStreak}`,
      title,
      body,
      data: {
        type: 'streak',
        currentStreak,
        longestStreak,
      },
      trigger: null, // Send immediately
    });
  }

  // Send daily reminder
  async scheduleDailyReminder(
    hour: number = 9,
    minute: number = 0
  ): Promise<string> {
    return this.sendLocalNotification({
      id: 'daily-reminder',
      title: '📋 Daily Migration Check-in',
      body: 'Time to check your migration progress! Complete a task to keep your streak alive.',
      data: {
        type: 'reminder',
        reminderType: 'daily',
      },
      trigger: {
        hour,
        minute,
        repeats: true,
      },
    });
  }

  // Send weekly summary
  async scheduleWeeklySummary(): Promise<string> {
    return this.sendLocalNotification({
      id: 'weekly-summary',
      title: '📊 Weekly Progress Summary',
      body: "Check out your progress this week and see how far you've come!",
      data: {
        type: 'summary',
        summaryType: 'weekly',
      },
      trigger: {
        hour: 10,
        minute: 0,
        weekday: 1, // Monday
        repeats: true,
      },
    });
  }

  // Send milestone celebration
  async sendMilestoneNotification(
    milestone: string,
    progress: number
  ): Promise<string> {
    const messages = [
      `🎉 You've reached ${milestone}! ${progress}% complete!`,
      `🌟 Milestone achieved: ${milestone}! You're ${progress}% there!`,
      `🏆 Congratulations! You've hit ${milestone}! ${progress}% done!`,
    ];

    const randomMessage = messages[Math.floor(Math.random() * messages.length)];

    return this.sendLocalNotification({
      id: `milestone-${milestone}`,
      title: '🎯 Milestone Reached!',
      body: randomMessage,
      data: {
        type: 'milestone',
        milestone,
        progress,
      },
      trigger: null, // Send immediately
    });
  }

  // Send motivational message
  async sendMotivationalMessage(message: string): Promise<string> {
    return this.sendLocalNotification({
      id: `motivation-${Date.now()}`,
      title: '💪 Motivational Boost',
      body: message,
      data: {
        type: 'motivation',
      },
      trigger: null, // Send immediately
    });
  }

  // Cancel specific notification
  async cancelNotification(notificationId: string): Promise<void> {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  }

  // Cancel all notifications
  async cancelAllNotifications(): Promise<void> {
    await Notifications.cancelAllScheduledNotificationsAsync();
  }

  // Get all scheduled notifications
  async getScheduledNotifications(): Promise<
    Notifications.NotificationRequest[]
  > {
    return await Notifications.getAllScheduledNotificationsAsync();
  }

  // Add notification listener
  addNotificationListener(
    callback: (notification: Notifications.Notification) => void
  ): Notifications.Subscription {
    return Notifications.addNotificationReceivedListener(callback);
  }

  // Add notification response listener (when user taps notification)
  addNotificationResponseListener(
    callback: (response: Notifications.NotificationResponse) => void
  ): Notifications.Subscription {
    return Notifications.addNotificationResponseReceivedListener(callback);
  }

  // Get push token
  getPushToken(): string | null {
    return this.expoPushToken;
  }

  // Send push notification (requires backend)
  async sendPushNotification(
    pushToken: string,
    title: string,
    body: string,
    data?: Record<string, unknown>
  ): Promise<void> {
    // This would typically be handled by your backend
    // For now, we'll just log it
    console.log('Push notification would be sent:', {
      to: pushToken,
      title,
      body,
      data,
    });
  }
}

export default new NotificationService();
