import { Achievement, StreakData } from '../types';
import { Checklist } from '../types';
import {
  startOfWeek,
  startOfMonth,
  isToday,
  isYesterday,
  subDays,
  format,
} from 'date-fns';

// Achievement definitions
export const ACHIEVEMENTS: Omit<
  Achievement,
  'unlockedAt' | 'progress' | 'currentValue'
>[] = [
  // Progress-based achievements
  {
    id: 'first-item',
    title: 'First Step',
    description: 'Complete your first checklist item',
    icon: 'flag',
    type: 'bronze',
    category: 'progress',
    requiredValue: 1,
  },
  {
    id: 'ten-items',
    title: 'Getting Started',
    description: 'Complete 10 checklist items',
    icon: 'trending-up',
    type: 'silver',
    category: 'progress',
    requiredValue: 10,
  },
  {
    id: 'fifty-items',
    title: 'Halfway There',
    description: 'Complete 50 checklist items',
    icon: 'star',
    type: 'gold',
    category: 'progress',
    requiredValue: 50,
  },
  {
    id: 'hundred-items',
    title: 'Century Club',
    description: 'Complete 100 checklist items',
    icon: 'emoji-events',
    type: 'platinum',
    category: 'progress',
    requiredValue: 100,
  },

  // Streak-based achievements
  {
    id: 'three-day-streak',
    title: 'Consistent',
    description: 'Maintain a 3-day completion streak',
    icon: 'local-fire-department',
    type: 'bronze',
    category: 'streak',
    requiredValue: 3,
  },
  {
    id: 'week-streak',
    title: 'Week Warrior',
    description: 'Maintain a 7-day completion streak',
    icon: 'whatshot',
    type: 'silver',
    category: 'streak',
    requiredValue: 7,
  },
  {
    id: 'month-streak',
    title: 'Monthly Master',
    description: 'Maintain a 30-day completion streak',
    icon: 'auto-awesome',
    type: 'gold',
    category: 'streak',
    requiredValue: 30,
  },

  // Completion-based achievements
  {
    id: 'first-checklist',
    title: 'Checklist Champion',
    description: 'Complete your first full checklist',
    icon: 'check-circle',
    type: 'bronze',
    category: 'completion',
    requiredValue: 1,
  },
  {
    id: 'category-master',
    title: 'Category Master',
    description: 'Complete all items in a single category',
    icon: 'category',
    type: 'silver',
    category: 'completion',
    requiredValue: 1,
  },

  // Milestone achievements
  {
    id: 'efficiency-expert',
    title: 'Efficiency Expert',
    description: 'Complete 5 items in a single day',
    icon: 'speed',
    type: 'gold',
    category: 'milestone',
    requiredValue: 5,
  },
  {
    id: 'early-bird',
    title: 'Early Bird',
    description: 'Complete an item before 9 AM',
    icon: 'wb-sunny',
    type: 'special',
    category: 'milestone',
    requiredValue: 1,
  },
];

class AchievementService {
  // Calculate current progress for all achievements
  calculateAchievementProgress(
    checklists: Checklist[],
    existingAchievements: Achievement[] = []
  ): Achievement[] {
    const completedItems = checklists.reduce(
      (total, checklist) => total + checklist.completedItems,
      0
    );

    const streakData = this.calculateStreakData(checklists);
    const todayCompletions = this.getTodayCompletions(checklists);

    return ACHIEVEMENTS.map(achievementDef => {
      const existing = existingAchievements.find(
        a => a.id === achievementDef.id
      );
      let currentValue = 0;
      let progress = 0;

      switch (achievementDef.category) {
        case 'progress':
          currentValue = completedItems;
          break;
        case 'streak':
          currentValue = streakData.currentStreak;
          break;
        case 'completion':
          currentValue = checklists.filter(c => c.progress === 100).length;
          break;
        case 'milestone':
          if (achievementDef.id === 'efficiency-expert') {
            currentValue = todayCompletions;
          } else if (achievementDef.id === 'early-bird') {
            // This would need to be tracked in real-time
            currentValue = 0;
          }
          break;
      }

      progress = Math.min(
        (currentValue / (achievementDef.requiredValue || 1)) * 100,
        100
      );

      return {
        ...achievementDef,
        unlockedAt:
          existing?.unlockedAt || (progress >= 100 ? new Date() : undefined),
        progress,
        currentValue,
      };
    });
  }

  // Calculate streak data from checklists
  calculateStreakData(checklists: Checklist[]): StreakData {
    const allItems = checklists.flatMap(checklist =>
      checklist.items.filter(item => item.isCompleted && item.completedAt)
    );

    // Sort by completion date
    const sortedItems = allItems.sort(
      (a, b) =>
        new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime()
    );

    const dailyHistory = this.generateDailyHistory(sortedItems);
    const currentStreak = this.calculateCurrentStreak(dailyHistory);
    const longestStreak = this.calculateLongestStreak(dailyHistory);
    const weeklyCompletions = this.calculateWeeklyCompletions(sortedItems);
    const monthlyCompletions = this.calculateMonthlyCompletions(sortedItems);

    return {
      currentStreak,
      longestStreak,
      lastCompletedDate: sortedItems[0]?.completedAt,
      weeklyCompletions,
      monthlyCompletions,
      dailyHistory,
    };
  }

  // Generate daily history for the last 30 days
  private generateDailyHistory(
    completedItems: any[]
  ): StreakData['dailyHistory'] {
    const history: StreakData['dailyHistory'] = [];

    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dayItems = completedItems.filter(
        item =>
          isToday(new Date(item.completedAt)) ||
          isYesterday(new Date(item.completedAt)) ||
          format(new Date(item.completedAt), 'yyyy-MM-dd') ===
            format(date, 'yyyy-MM-dd')
      );

      history.push({
        date,
        completed: dayItems.length > 0,
        count: dayItems.length,
      });
    }

    return history;
  }

  // Calculate current streak
  private calculateCurrentStreak(
    dailyHistory: StreakData['dailyHistory']
  ): number {
    let streak = 0;

    for (let i = dailyHistory.length - 1; i >= 0; i--) {
      if (dailyHistory[i].completed) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  }

  // Calculate longest streak
  private calculateLongestStreak(
    dailyHistory: StreakData['dailyHistory']
  ): number {
    let currentStreak = 0;
    let longestStreak = 0;

    for (const day of dailyHistory) {
      if (day.completed) {
        currentStreak++;
        longestStreak = Math.max(longestStreak, currentStreak);
      } else {
        currentStreak = 0;
      }
    }

    return longestStreak;
  }

  // Calculate weekly completions
  private calculateWeeklyCompletions(completedItems: any[]): number {
    const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
    return completedItems.filter(
      item => new Date(item.completedAt) >= weekStart
    ).length;
  }

  // Calculate monthly completions
  private calculateMonthlyCompletions(completedItems: any[]): number {
    const monthStart = startOfMonth(new Date());
    return completedItems.filter(
      item => new Date(item.completedAt) >= monthStart
    ).length;
  }

  // Get today's completions
  private getTodayCompletions(checklists: Checklist[]): number {
    const today = new Date();
    return checklists.flatMap(checklist =>
      checklist.items.filter(
        item =>
          item.isCompleted &&
          item.completedAt &&
          isToday(new Date(item.completedAt))
      )
    ).length;
  }

  // Get newly unlocked achievements
  getNewlyUnlockedAchievements(
    oldAchievements: Achievement[],
    newAchievements: Achievement[]
  ): Achievement[] {
    return newAchievements.filter(newAchievement => {
      const oldAchievement = oldAchievements.find(
        a => a.id === newAchievement.id
      );
      return newAchievement.unlockedAt && !oldAchievement?.unlockedAt;
    });
  }

  // Get motivational message based on progress
  getMotivationalMessage(
    achievements: Achievement[],
    streakData: StreakData
  ): string {
    const unlockedCount = achievements.filter(a => a.unlockedAt).length;
    const totalAchievements = achievements.length;
    const progress = (unlockedCount / totalAchievements) * 100;

    if (streakData.currentStreak >= 7) {
      return "🔥 Amazing streak! You're on fire!";
    } else if (streakData.currentStreak >= 3) {
      return '💪 Great consistency! Keep it up!';
    } else if (progress >= 50) {
      return '⭐ Halfway to achievement mastery!';
    } else if (progress >= 25) {
      return '🚀 Making great progress!';
    } else {
      return "🎯 Every step counts! You've got this!";
    }
  }

  // Get next achievement to unlock
  getNextAchievement(achievements: Achievement[]): Achievement | null {
    const lockedAchievements = achievements.filter(a => !a.unlockedAt);
    if (lockedAchievements.length === 0) return null;

    // Sort by progress (highest first) and then by required value (lowest first)
    return lockedAchievements.sort((a, b) => {
      if ((b.progress || 0) !== (a.progress || 0)) {
        return (b.progress || 0) - (a.progress || 0);
      }
      return (a.requiredValue || 1) - (b.requiredValue || 1);
    })[0];
  }
}

export default new AchievementService();
