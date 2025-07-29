import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

class HapticService {
  // Check if haptics are supported
  isSupported(): boolean {
    return Platform.OS === 'ios' || Platform.OS === 'android';
  }

  // Light impact for subtle feedback
  light(): void {
    if (this.isSupported()) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  }

  // Medium impact for standard interactions
  medium(): void {
    if (this.isSupported()) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  }

  // Heavy impact for important actions
  heavy(): void {
    if (this.isSupported()) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    }
  }

  // Success feedback for achievements and completions
  success(): void {
    if (this.isSupported()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  }

  // Warning feedback for important notices
  warning(): void {
    if (this.isSupported()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
  }

  // Error feedback for failures or errors
  error(): void {
    if (this.isSupported()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  }

  // Selection feedback for UI interactions
  selection(): void {
    if (this.isSupported()) {
      Haptics.selectionAsync();
    }
  }

  // Achievement unlocked feedback
  achievementUnlocked(): void {
    if (this.isSupported()) {
      // Create a sequence of haptic feedback for achievement celebration
      setTimeout(
        () =>
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
        0
      );
      setTimeout(
        () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium),
        200
      );
      setTimeout(
        () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light),
        400
      );
    }
  }

  // Streak milestone feedback
  streakMilestone(): void {
    if (this.isSupported()) {
      // Create a sequence for streak milestones
      setTimeout(
        () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy),
        0
      );
      setTimeout(
        () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium),
        150
      );
      setTimeout(
        () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light),
        300
      );
    }
  }

  // Progress milestone feedback
  progressMilestone(): void {
    if (this.isSupported()) {
      // Create a sequence for progress milestones
      setTimeout(
        () =>
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
        0
      );
      setTimeout(
        () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium),
        100
      );
    }
  }

  // Button press feedback
  buttonPress(): void {
    if (this.isSupported()) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  }

  // Toggle feedback
  toggle(): void {
    if (this.isSupported()) {
      Haptics.selectionAsync();
    }
  }

  // Swipe feedback
  swipe(): void {
    if (this.isSupported()) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  }

  // Long press feedback
  longPress(): void {
    if (this.isSupported()) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  }

  // Celebration sequence for major achievements
  celebration(): void {
    if (this.isSupported()) {
      // Create a celebration sequence
      setTimeout(
        () =>
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
        0
      );
      setTimeout(
        () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy),
        200
      );
      setTimeout(
        () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium),
        400
      );
      setTimeout(
        () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light),
        600
      );
      setTimeout(
        () =>
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
        800
      );
    }
  }
}

export default new HapticService();
