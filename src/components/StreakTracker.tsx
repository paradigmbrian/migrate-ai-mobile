import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Icon } from '@rneui/themed';
import { format, isToday, isYesterday } from 'date-fns';

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate?: Date;
  weeklyCompletions: number; // Items completed this week
  monthlyCompletions: number; // Items completed this month
  dailyHistory: {
    date: Date;
    completed: boolean;
    count: number; // Number of items completed that day
  }[];
}

interface StreakTrackerProps {
  streakData: StreakData;
  size?: 'small' | 'medium' | 'large';
  showHistory?: boolean;
  maxHistoryDays?: number;
}

const StreakTracker: React.FC<StreakTrackerProps> = ({
  streakData,
  size = 'medium',
  showHistory = true,
  maxHistoryDays = 7,
}) => {
  const getSizeConfig = () => {
    switch (size) {
      case 'small':
        return { daySize: 24, text: 12, icon: 16 };
      case 'large':
        return { daySize: 32, text: 16, icon: 24 };
      default:
        return { daySize: 28, text: 14, icon: 20 };
    }
  };

  const sizeConfig = getSizeConfig();

  const getDayLabel = (date: Date) => {
    if (isToday(date)) return 'Today';
    if (isYesterday(date)) return 'Yesterday';
    return format(date, 'EEE');
  };

  const getDayColor = (date: Date, completed: boolean) => {
    if (isToday(date)) {
      return completed ? '#10B981' : '#F59E0B';
    }
    return completed ? '#10B981' : '#E5E7EB';
  };

  const renderDayIndicator = (
    dayData: StreakData['dailyHistory'][0],
    index: number
  ) => {
    const isTodayDate = isToday(dayData.date);
    const color = getDayColor(dayData.date, dayData.completed);

    return (
      <View key={index} style={styles.dayContainer}>
        <View
          style={[
            styles.dayIndicator,
            {
              width: sizeConfig.daySize,
              height: sizeConfig.daySize,
              backgroundColor: color,
              borderWidth: isTodayDate ? 2 : 0,
              borderColor: '#F59E0B',
            },
          ]}
        >
          {dayData.completed && (
            <Icon name="check" size={sizeConfig.icon * 0.6} color="#FFFFFF" />
          )}
        </View>
        <Text style={[styles.dayLabel, { fontSize: sizeConfig.text * 0.8 }]}>
          {getDayLabel(dayData.date)}
        </Text>
        {dayData.count > 0 && (
          <Text style={[styles.dayCount, { fontSize: sizeConfig.text * 0.7 }]}>
            {dayData.count}
          </Text>
        )}
      </View>
    );
  };

  const getStreakEmoji = (streak: number) => {
    if (streak >= 30) return '🔥';
    if (streak >= 14) return '⚡';
    if (streak >= 7) return '💪';
    if (streak >= 3) return '🎯';
    return '🚀';
  };

  return (
    <View style={styles.container}>
      {/* Streak Summary */}
      <View style={styles.summaryContainer}>
        <View style={styles.streakItem}>
          <Icon
            name="local-fire-department"
            size={sizeConfig.icon}
            color="#F59E0B"
          />
          <View style={styles.streakTextContainer}>
            <Text
              style={[styles.streakNumber, { fontSize: sizeConfig.text * 1.2 }]}
            >
              {streakData.currentStreak}
            </Text>
            <Text
              style={[styles.streakLabel, { fontSize: sizeConfig.text * 0.8 }]}
            >
              Current Streak
            </Text>
          </View>
        </View>

        <View style={styles.streakItem}>
          <Icon name="emoji-events" size={sizeConfig.icon} color="#FFD700" />
          <View style={styles.streakTextContainer}>
            <Text
              style={[styles.streakNumber, { fontSize: sizeConfig.text * 1.2 }]}
            >
              {streakData.longestStreak}
            </Text>
            <Text
              style={[styles.streakLabel, { fontSize: sizeConfig.text * 0.8 }]}
            >
              Best Streak
            </Text>
          </View>
        </View>
      </View>

      {/* Weekly Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Icon
            name="calendar-today"
            size={sizeConfig.icon * 0.8}
            color="#3B82F6"
          />
          <Text style={[styles.statText, { fontSize: sizeConfig.text }]}>
            {streakData.weeklyCompletions} this week
          </Text>
        </View>
        <View style={styles.statItem}>
          <Icon name="event" size={sizeConfig.icon * 0.8} color="#8B5CF6" />
          <Text style={[styles.statText, { fontSize: sizeConfig.text }]}>
            {streakData.monthlyCompletions} this month
          </Text>
        </View>
      </View>

      {/* Daily History */}
      {showHistory && (
        <View style={styles.historyContainer}>
          <Text style={[styles.historyTitle, { fontSize: sizeConfig.text }]}>
            Recent Activity
          </Text>
          <View style={styles.daysContainer}>
            {streakData.dailyHistory
              .slice(-maxHistoryDays)
              .map((dayData, index) => renderDayIndicator(dayData, index))}
          </View>
        </View>
      )}

      {/* Motivational Message */}
      {streakData.currentStreak > 0 && (
        <View style={styles.motivationContainer}>
          <Text style={[styles.motivationText, { fontSize: sizeConfig.text }]}>
            {getStreakEmoji(streakData.currentStreak)} Keep it up!
            {streakData.currentStreak >= 7
              ? ' Amazing streak!'
              : ' Great progress!'}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  streakItem: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  streakTextContainer: {
    marginLeft: 8,
  },
  streakNumber: {
    fontWeight: '700',
    color: '#111827',
  },
  streakLabel: {
    color: '#6B7280',
    marginTop: 2,
  },
  statsContainer: {
    marginBottom: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statText: {
    marginLeft: 8,
    color: '#374151',
    fontWeight: '500',
  },
  historyContainer: {
    marginBottom: 12,
  },
  historyTitle: {
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  daysContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayContainer: {
    alignItems: 'center',
  },
  dayIndicator: {
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  dayLabel: {
    color: '#6B7280',
    fontWeight: '500',
    marginBottom: 2,
  },
  dayCount: {
    color: '#10B981',
    fontWeight: '600',
  },
  motivationContainer: {
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  motivationText: {
    color: '#059669',
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default StreakTracker;
