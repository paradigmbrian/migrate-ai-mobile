import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Icon } from '@rneui/themed';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: 'bronze' | 'silver' | 'gold' | 'platinum' | 'special';
  category: 'progress' | 'streak' | 'completion' | 'milestone' | 'special';
  unlockedAt?: Date;
  progress?: number; // 0-100 for progress-based achievements
  requiredValue?: number; // Required value to unlock
  currentValue?: number; // Current progress value
}

interface AchievementBadgeProps {
  achievement: Achievement;
  size?: 'small' | 'medium' | 'large';
  showProgress?: boolean;
  onPress?: () => void;
  interactive?: boolean;
}

const AchievementBadge: React.FC<AchievementBadgeProps> = ({
  achievement,
  size = 'medium',
  showProgress = false,
  onPress,
  interactive = true,
}) => {
  const isUnlocked = !!achievement.unlockedAt;
  const progress = achievement.progress || 0;

  const getSizeConfig = () => {
    switch (size) {
      case 'small':
        return { container: 60, icon: 24, text: 10 };
      case 'large':
        return { container: 120, icon: 48, text: 16 };
      default:
        return { container: 80, icon: 32, text: 12 };
    }
  };

  const getTypeColors = (type: Achievement['type']) => {
    switch (type) {
      case 'bronze':
        return { primary: '#CD7F32', secondary: '#F4E4BC' };
      case 'silver':
        return { primary: '#C0C0C0', secondary: '#F5F5F5' };
      case 'gold':
        return { primary: '#FFD700', secondary: '#FFF8DC' };
      case 'platinum':
        return { primary: '#E5E4E2', secondary: '#F8F8F8' };
      case 'special':
        return { primary: '#8B5CF6', secondary: '#F3F4F6' };
      default:
        return { primary: '#6B7280', secondary: '#F3F4F6' };
    }
  };

  const sizeConfig = getSizeConfig();
  const colors = getTypeColors(achievement.type);

  const BadgeContent = () => (
    <View
      style={[
        styles.container,
        {
          width: sizeConfig.container,
          height: sizeConfig.container,
          backgroundColor: isUnlocked ? colors.primary : '#E5E7EB',
          opacity: isUnlocked ? 1 : 0.6,
        },
      ]}
    >
      <Icon
        name={achievement.icon}
        size={sizeConfig.icon}
        color={isUnlocked ? '#FFFFFF' : '#9CA3AF'}
      />

      {showProgress && !isUnlocked && progress > 0 && (
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${progress}%`,
                  backgroundColor: colors.primary,
                },
              ]}
            />
          </View>
          <Text style={styles.progressText}>{Math.round(progress)}%</Text>
        </View>
      )}
    </View>
  );

  if (!interactive) {
    return <BadgeContent />;
  }

  return (
    <TouchableOpacity
      style={styles.touchable}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={!isUnlocked}
    >
      <BadgeContent />
      <View style={styles.textContainer}>
        <Text
          style={[
            styles.title,
            { fontSize: sizeConfig.text },
            { color: isUnlocked ? '#111827' : '#9CA3AF' },
          ]}
          numberOfLines={1}
        >
          {achievement.title}
        </Text>
        {size !== 'small' && (
          <Text
            style={[
              styles.description,
              { fontSize: sizeConfig.text - 2 },
              { color: isUnlocked ? '#6B7280' : '#9CA3AF' },
            ]}
            numberOfLines={2}
          >
            {achievement.description}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  touchable: {
    alignItems: 'center',
    marginHorizontal: 8,
    marginVertical: 4,
  },
  container: {
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  progressContainer: {
    position: 'absolute',
    bottom: -8,
    left: 4,
    right: 4,
    alignItems: 'center',
  },
  progressBar: {
    width: '100%',
    height: 2,
    backgroundColor: '#E5E7EB',
    borderRadius: 1,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 1,
  },
  progressText: {
    fontSize: 8,
    color: '#6B7280',
    marginTop: 2,
    fontWeight: '500',
  },
  textContainer: {
    marginTop: 8,
    alignItems: 'center',
    maxWidth: 100,
  },
  title: {
    fontWeight: '600',
    textAlign: 'center',
  },
  description: {
    textAlign: 'center',
    marginTop: 2,
  },
});

export default AchievementBadge;
