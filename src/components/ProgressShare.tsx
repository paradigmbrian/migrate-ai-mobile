import React, { useState } from 'react';
import { View, StyleSheet, Share, Alert } from 'react-native';
import { Text, Button, Icon, Card } from '@rneui/themed';
// import * as Sharing from 'expo-sharing'; // Temporarily disabled
import { Achievement } from '../types';
import { format } from 'date-fns';

interface ProgressShareProps {
  overallProgress: number;
  completedItems: number;
  totalItems: number;
  currentStreak: number;
  longestStreak: number;
  recentAchievements: Achievement[];
  originCountry: string;
  destinationCountry: string;
  onShare?: () => void;
}

const ProgressShare: React.FC<ProgressShareProps> = ({
  overallProgress,
  completedItems,
  totalItems,
  currentStreak,
  longestStreak,
  recentAchievements,
  originCountry,
  destinationCountry,
  onShare,
}) => {
  const [isSharing, setIsSharing] = useState(false);

  const generateShareText = (): string => {
    const today = format(new Date(), 'MMMM d, yyyy');

    let shareText = `🌍 Migration Progress Update - ${today}\n\n`;
    shareText += `📍 Journey: ${originCountry} → ${destinationCountry}\n`;
    shareText += `📊 Progress: ${Math.round(overallProgress)}% complete\n`;
    shareText += `✅ Completed: ${completedItems}/${totalItems} items\n`;

    if (currentStreak > 0) {
      shareText += `🔥 Current Streak: ${currentStreak} days\n`;
    }

    if (longestStreak > 0) {
      shareText += `🏆 Best Streak: ${longestStreak} days\n`;
    }

    if (recentAchievements.length > 0) {
      shareText += `\n🏅 Recent Achievements:\n`;
      recentAchievements.slice(0, 3).forEach(achievement => {
        shareText += `• ${achievement.title}\n`;
      });
    }

    shareText += `\n#MigrationJourney #Progress #Achievement`;

    return shareText;
  };

  // const generateShareImage = (): string => {
  //   // This would generate a shareable image
  //   // For now, we'll return a placeholder
  //   return 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
  // };

  const handleShare = async (): Promise<void> => {
    try {
      setIsSharing(true);
      onShare?.();

      const shareText = generateShareText();

      const result = await Share.share({
        message: shareText,
        title: 'My Migration Progress',
      });

      if (result.action === Share.sharedAction) {
        console.log('Content shared successfully');
      }
    } catch (error) {
      console.error('Error sharing:', error);
      Alert.alert('Error', 'Failed to share progress. Please try again.');
    } finally {
      setIsSharing(false);
    }
  };

  const handleShareImage = async (): Promise<void> => {
    try {
      setIsSharing(true);
      onShare?.();

      // Temporarily fallback to text sharing
      await handleShare();
    } catch (error) {
      console.error('Error sharing image:', error);
      Alert.alert('Error', 'Failed to share image. Please try again.');
    } finally {
      setIsSharing(false);
    }
  };

  const getProgressEmoji = (progress: number): string => {
    if (progress >= 90) return '🎉';
    if (progress >= 75) return '🌟';
    if (progress >= 50) return '💪';
    if (progress >= 25) return '🚀';
    return '🎯';
  };

  const getStreakEmoji = (streak: number): string => {
    if (streak >= 30) return '🔥';
    if (streak >= 14) return '⚡';
    if (streak >= 7) return '💪';
    if (streak >= 3) return '🎯';
    return '🚀';
  };

  return (
    <Card containerStyle={styles.container}>
      <View style={styles.header}>
        <Icon name="share" size={24} color="#3B82F6" />
        <Text h4 style={styles.title}>
          Share Progress
        </Text>
      </View>

      <View style={styles.progressSummary}>
        <View style={styles.progressItem}>
          <Text style={styles.progressEmoji}>
            {getProgressEmoji(overallProgress)}
          </Text>
          <Text style={styles.progressText}>
            {Math.round(overallProgress)}% Complete
          </Text>
        </View>

        <View style={styles.progressItem}>
          <Text style={styles.progressEmoji}>
            {getStreakEmoji(currentStreak)}
          </Text>
          <Text style={styles.progressText}>{currentStreak} Day Streak</Text>
        </View>

        <View style={styles.progressItem}>
          <Text style={styles.progressEmoji}>🏆</Text>
          <Text style={styles.progressText}>
            {recentAchievements.length} Achievements
          </Text>
        </View>
      </View>

      <View style={styles.journeyInfo}>
        <Text style={styles.journeyText}>
          📍 {originCountry} → {destinationCountry}
        </Text>
        <Text style={styles.journeyText}>
          ✅ {completedItems}/{totalItems} items completed
        </Text>
      </View>

      {recentAchievements.length > 0 && (
        <View style={styles.achievementsSection}>
          <Text style={styles.sectionTitle}>Recent Achievements</Text>
          {recentAchievements.slice(0, 3).map(achievement => (
            <View key={achievement.id} style={styles.achievementItem}>
              <Icon
                name={achievement.icon}
                size={16}
                color={achievement.unlockedAt ? '#10B981' : '#9CA3AF'}
              />
              <Text style={styles.achievementText}>{achievement.title}</Text>
            </View>
          ))}
        </View>
      )}

      <View style={styles.shareButtons}>
        <Button
          title="Share Text"
          icon={{
            name: 'textsms',
            color: '#FFFFFF',
            size: 16,
          }}
          onPress={handleShare}
          loading={isSharing}
          disabled={isSharing}
          containerStyle={styles.shareButton}
        />

        <Button
          title="Share Image"
          icon={{
            name: 'image',
            color: '#FFFFFF',
            size: 16,
          }}
          onPress={handleShareImage}
          loading={isSharing}
          disabled={isSharing}
          type="outline"
          containerStyle={styles.shareButton}
        />
      </View>

      <Text style={styles.disclaimer}>
        Share your migration journey and inspire others! 🚀
      </Text>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 16,
    borderRadius: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    marginLeft: 8,
    color: '#111827',
  },
  progressSummary: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  progressItem: {
    alignItems: 'center',
  },
  progressEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  progressText: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    fontWeight: '500',
  },
  journeyInfo: {
    backgroundColor: '#F3F4F6',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  journeyText: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
  },
  achievementsSection: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  achievementText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 8,
  },
  shareButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  shareButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  disclaimer: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default ProgressShare;
