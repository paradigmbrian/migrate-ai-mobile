import React, { useState, useMemo } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Icon, Chip } from '@rneui/themed';
import { useChecklistStore } from '../stores/checklistStore';
import CircularProgress from '../components/CircularProgress';
import AchievementBadge from '../components/AchievementBadge';
import StreakTracker from '../components/StreakTracker';
import achievementService from '../services/achievementService';


const ProgressScreen: React.FC = () => {
  const { checklists } = useChecklistStore();
  const [selectedTimeframe, setSelectedTimeframe] = useState<
    'week' | 'month' | 'all'
  >('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Calculate overall progress
  const overallProgress = useMemo(() => {
    const totalItems = checklists.reduce(
      (total, checklist) => total + checklist.totalItems,
      0
    );
    const completedItems = checklists.reduce(
      (total, checklist) => total + checklist.completedItems,
      0
    );
    return totalItems > 0 ? (completedItems / totalItems) * 100 : 0;
  }, [checklists]);

  // Calculate achievements
  const achievements = useMemo(() => {
    return achievementService.calculateAchievementProgress(checklists);
  }, [checklists]);

  // Calculate streak data
  const streakData = useMemo(() => {
    return achievementService.calculateStreakData(checklists);
  }, [checklists]);

  // Get motivational message
  const motivationalMessage = useMemo(() => {
    return achievementService.getMotivationalMessage(achievements, streakData);
  }, [achievements, streakData]);

  // Get next achievement
  const nextAchievement = useMemo(() => {
    return achievementService.getNextAchievement(achievements);
  }, [achievements]);

  // Filter achievements by category
  const filteredAchievements = useMemo(() => {
    if (selectedCategory === 'all') return achievements;
    return achievements.filter(
      achievement => achievement.category === selectedCategory
    );
  }, [achievements, selectedCategory]);

  // Get category statistics
  const categoryStats = useMemo(() => {
    const stats: Record<
      string,
      { completed: number; total: number; progress: number }
    > = {};

    checklists.forEach(checklist => {
      checklist.items.forEach(item => {
        if (!stats[item.category]) {
          stats[item.category] = { completed: 0, total: 0, progress: 0 };
        }
        stats[item.category].total++;
        if (item.isCompleted) {
          stats[item.category].completed++;
        }
      });
    });

    // Calculate progress for each category
    Object.keys(stats).forEach(category => {
      const stat = stats[category];
      stat.progress = stat.total > 0 ? (stat.completed / stat.total) * 100 : 0;
    });

    return stats;
  }, [checklists]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'pre-departure':
        return 'flight-takeoff';
      case 'arrival':
        return 'flight-land';
      case 'setup':
        return 'build';
      case 'legal':
        return 'gavel';
      case 'housing':
        return 'home';
      case 'work':
        return 'work';
      case 'healthcare':
        return 'local-hospital';
      case 'education':
        return 'school';
      case 'transportation':
        return 'directions-car';
      default:
        return 'list';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'pre-departure':
        return '#3B82F6';
      case 'arrival':
        return '#10B981';
      case 'setup':
        return '#F59E0B';
      case 'legal':
        return '#EF4444';
      case 'housing':
        return '#8B5CF6';
      case 'work':
        return '#06B6D4';
      case 'healthcare':
        return '#EC4899';
      case 'education':
        return '#84CC16';
      case 'transportation':
        return '#F97316';
      default:
        return '#6B7280';
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Overall Progress */}
      <Card containerStyle={styles.progressCard}>
        <View style={styles.progressHeader}>
          <Text h4 style={styles.progressTitle}>
            Overall Progress
          </Text>
          <Text style={styles.progressSubtitle}>Your migration journey</Text>
        </View>

        <View style={styles.progressContent}>
          <CircularProgress
            progress={overallProgress}
            size={150}
            strokeWidth={12}
            primaryColor="#10B981"
            secondaryColor="#E5E7EB"
            showPercentage={true}
            showText={true}
            text="Complete"
          />

          <View style={styles.progressStats}>
            <View style={styles.statItem}>
              <Icon name="check-circle" size={24} color="#10B981" />
              <Text style={styles.statNumber}>
                {checklists.reduce(
                  (total, checklist) => total + checklist.completedItems,
                  0
                )}
              </Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="pending" size={24} color="#F59E0B" />
              <Text style={styles.statNumber}>
                {checklists.reduce(
                  (total, checklist) => total + checklist.totalItems,
                  0
                ) -
                  checklists.reduce(
                    (total, checklist) => total + checklist.completedItems,
                    0
                  )}
              </Text>
              <Text style={styles.statLabel}>Remaining</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="schedule" size={24} color="#6B7280" />
              <Text style={styles.statNumber}>
                {checklists.reduce(
                  (total, checklist) =>
                    total + checklist.estimatedCompletionTime,
                  0
                )}
              </Text>
              <Text style={styles.statLabel}>Days Left</Text>
            </View>
          </View>
        </View>
      </Card>

      {/* Streak Tracking */}
      <Card containerStyle={styles.streakCard}>
        <Text h4 style={styles.cardTitle}>
          Your Streak
        </Text>
        <StreakTracker streakData={streakData} size="medium" />
      </Card>

      {/* Motivational Message */}
      <Card containerStyle={styles.motivationCard}>
        <View style={styles.motivationContent}>
          <Icon name="emoji-events" size={32} color="#F59E0B" />
          <Text style={styles.motivationText}>{motivationalMessage}</Text>
        </View>
      </Card>

      {/* Next Achievement */}
      {nextAchievement && (
        <Card containerStyle={styles.nextAchievementCard}>
          <Text h4 style={styles.cardTitle}>
            Next Achievement
          </Text>
          <View style={styles.nextAchievementContent}>
            <AchievementBadge
              achievement={nextAchievement}
              size="large"
              showProgress={true}
              interactive={false}
            />
            <View style={styles.nextAchievementInfo}>
              <Text style={styles.nextAchievementTitle}>
                {nextAchievement.title}
              </Text>
              <Text style={styles.nextAchievementDescription}>
                {nextAchievement.description}
              </Text>
              <Text style={styles.nextAchievementProgress}>
                {nextAchievement.currentValue} / {nextAchievement.requiredValue}
                ({Math.round(nextAchievement.progress || 0)}%)
              </Text>
            </View>
          </View>
        </Card>
      )}

      {/* Category Progress */}
      <Card containerStyle={styles.categoryCard}>
        <Text h4 style={styles.cardTitle}>
          Progress by Category
        </Text>

        <View style={styles.categoryFilters}>
          <Chip
            title="All"
            type={selectedTimeframe === 'all' ? 'solid' : 'outline'}
            onPress={() => setSelectedTimeframe('all')}
            containerStyle={styles.filterChip}
          />
          <Chip
            title="Week"
            type={selectedTimeframe === 'week' ? 'solid' : 'outline'}
            onPress={() => setSelectedTimeframe('week')}
            containerStyle={styles.filterChip}
          />
          <Chip
            title="Month"
            type={selectedTimeframe === 'month' ? 'solid' : 'outline'}
            onPress={() => setSelectedTimeframe('month')}
            containerStyle={styles.filterChip}
          />
        </View>

        {Object.entries(categoryStats).map(([category, stats]) => (
          <View key={category} style={styles.categoryItem}>
            <View style={styles.categoryHeader}>
              <Icon
                name={getCategoryIcon(category)}
                size={20}
                color={getCategoryColor(category)}
              />
              <Text style={styles.categoryName}>
                {category
                  .replace('-', ' ')
                  .replace(/\b\w/g, l => l.toUpperCase())}
              </Text>
              <Text style={styles.categoryProgress}>
                {Math.round(stats.progress)}%
              </Text>
            </View>
            <View style={styles.categoryProgressBar}>
              <View
                style={[
                  styles.categoryProgressFill,
                  {
                    width: `${stats.progress}%`,
                    backgroundColor: getCategoryColor(category),
                  },
                ]}
              />
            </View>
            <Text style={styles.categoryStats}>
              {stats.completed} of {stats.total} items completed
            </Text>
          </View>
        ))}
      </Card>

      {/* Achievements */}
      <Card containerStyle={styles.achievementsCard}>
        <Text h4 style={styles.cardTitle}>
          Achievements
        </Text>

        <View style={styles.achievementFilters}>
          <Chip
            title="All"
            type={selectedCategory === 'all' ? 'solid' : 'outline'}
            onPress={() => setSelectedCategory('all')}
            containerStyle={styles.filterChip}
          />
          <Chip
            title="Progress"
            type={selectedCategory === 'progress' ? 'solid' : 'outline'}
            onPress={() => setSelectedCategory('progress')}
            containerStyle={styles.filterChip}
          />
          <Chip
            title="Streak"
            type={selectedCategory === 'streak' ? 'solid' : 'outline'}
            onPress={() => setSelectedCategory('streak')}
            containerStyle={styles.filterChip}
          />
          <Chip
            title="Completion"
            type={selectedCategory === 'completion' ? 'solid' : 'outline'}
            onPress={() => setSelectedCategory('completion')}
            containerStyle={styles.filterChip}
          />
        </View>

        <View style={styles.achievementsGrid}>
          {filteredAchievements.map(achievement => (
            <AchievementBadge
              key={achievement.id}
              achievement={achievement}
              size="medium"
              showProgress={true}
            />
          ))}
        </View>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  progressCard: {
    margin: 16,
    borderRadius: 12,
  },
  progressHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  progressTitle: {
    marginBottom: 4,
  },
  progressSubtitle: {
    color: '#6B7280',
    fontSize: 16,
  },
  progressContent: {
    alignItems: 'center',
  },
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginTop: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  streakCard: {
    margin: 16,
    borderRadius: 12,
  },
  motivationCard: {
    margin: 16,
    borderRadius: 12,
  },
  motivationContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  motivationText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#059669',
    marginLeft: 12,
    textAlign: 'center',
  },
  nextAchievementCard: {
    margin: 16,
    borderRadius: 12,
  },
  nextAchievementContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nextAchievementInfo: {
    flex: 1,
    marginLeft: 16,
  },
  nextAchievementTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  nextAchievementDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  nextAchievementProgress: {
    fontSize: 14,
    fontWeight: '500',
    color: '#10B981',
  },
  categoryCard: {
    margin: 16,
    borderRadius: 12,
  },
  cardTitle: {
    marginBottom: 16,
  },
  categoryFilters: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  filterChip: {
    marginRight: 8,
  },
  categoryItem: {
    marginBottom: 16,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginLeft: 8,
  },
  categoryProgress: {
    fontSize: 16,
    fontWeight: '600',
    color: '#10B981',
  },
  categoryProgressBar: {
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
    marginBottom: 4,
  },
  categoryProgressFill: {
    height: '100%',
    borderRadius: 3,
  },
  categoryStats: {
    fontSize: 14,
    color: '#6B7280',
  },
  achievementsCard: {
    margin: 16,
    borderRadius: 12,
  },
  achievementFilters: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
});

export default ProgressScreen;
