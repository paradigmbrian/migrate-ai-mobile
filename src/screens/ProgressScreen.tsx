import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Icon, Button } from '@rneui/themed';
import { useNavigation } from '@react-navigation/native';
import { MainScreenProps } from '../navigation/types';
import { useChecklistStore } from '../stores/checklistStore';

const ProgressScreen: React.FC = () => {
  const navigation = useNavigation<MainScreenProps['navigation']>();
  const { progressStats } = useChecklistStore();

  const overallProgress = progressStats.overallProgress;
  const totalChecklists = progressStats.totalChecklists;
  const completedItems = progressStats.completedItems;
  const totalItems = progressStats.totalItems;

  const getProgressMessage = (progress: number) => {
    if (progress >= 80) return "Excellent progress! You're almost there.";
    if (progress >= 50) return 'Good progress! Keep up the momentum.';
    if (progress >= 25) return 'Getting started! Every step counts.';
    return 'Just beginning! Take it one step at a time.';
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text h2 style={styles.title}>
          Progress Overview
        </Text>
        <Text style={styles.subtitle}>Track your migration journey</Text>
      </View>

      <View style={styles.content}>
        {/* Overall Progress */}
        <Card containerStyle={styles.card}>
          <Card.Title>Overall Progress</Card.Title>
          <View style={styles.progressCircle}>
            <View style={styles.progressCircleInner}>
              <Text style={styles.progressPercentage}>{overallProgress}%</Text>
              <Text style={styles.progressLabel}>Complete</Text>
            </View>
          </View>
          <Text style={styles.progressMessage}>
            {getProgressMessage(overallProgress)}
          </Text>
        </Card>

        {/* Statistics */}
        <Card containerStyle={styles.card}>
          <Card.Title>Statistics</Card.Title>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Icon name="assignment" size={32} color="#2563EB" />
              <Text style={styles.statNumber}>{totalChecklists}</Text>
              <Text style={styles.statLabel}>Active Checklists</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="check-circle" size={32} color="#10B981" />
              <Text style={styles.statNumber}>{completedItems}</Text>
              <Text style={styles.statLabel}>Completed Items</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="schedule" size={32} color="#F59E0B" />
              <Text style={styles.statNumber}>
                {totalItems - completedItems}
              </Text>
              <Text style={styles.statLabel}>Remaining Items</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="trending-up" size={32} color="#8B5CF6" />
              <Text style={styles.statNumber}>85%</Text>
              <Text style={styles.statLabel}>Efficiency</Text>
            </View>
          </View>
        </Card>

        {/* Recent Achievements */}
        <Card containerStyle={styles.card}>
          <Card.Title>Recent Achievements</Card.Title>
          <View style={styles.achievementItem}>
            <Icon name="emoji-events" size={24} color="#F59E0B" />
            <View style={styles.achievementContent}>
              <Text style={styles.achievementTitle}>First Milestone</Text>
              <Text style={styles.achievementSubtitle}>Completed 10 items</Text>
            </View>
          </View>
          <View style={styles.achievementItem}>
            <Icon name="star" size={24} color="#8B5CF6" />
            <View style={styles.achievementContent}>
              <Text style={styles.achievementTitle}>Consistency Award</Text>
              <Text style={styles.achievementSubtitle}>7 days in a row</Text>
            </View>
          </View>
          <View style={styles.achievementItem}>
            <Icon name="speed" size={24} color="#10B981" />
            <View style={styles.achievementContent}>
              <Text style={styles.achievementTitle}>Quick Progress</Text>
              <Text style={styles.achievementSubtitle}>
                Completed 5 items today
              </Text>
            </View>
          </View>
        </Card>

        {/* Next Steps */}
        <Card containerStyle={styles.card}>
          <Card.Title>Next Steps</Card.Title>
          <View style={styles.nextStepItem}>
            <Icon name="priority-high" size={20} color="#EF4444" />
            <Text style={styles.nextStepText}>
              Submit visa application documents
            </Text>
          </View>
          <View style={styles.nextStepItem}>
            <Icon name="schedule" size={20} color="#F59E0B" />
            <Text style={styles.nextStepText}>
              Schedule medical examination
            </Text>
          </View>
          <View style={styles.nextStepItem}>
            <Icon name="info" size={20} color="#3B82F6" />
            <Text style={styles.nextStepText}>Research housing options</Text>
          </View>
        </Card>

        {/* Actions */}
        <View style={styles.actions}>
          <Button
            title="View All Checklists"
            type="outline"
            onPress={() => navigation.navigate('Checklists' as never)}
            containerStyle={styles.actionButton}
          />
          <Button
            title="Create New Checklist"
            onPress={() => navigation.navigate('Onboarding' as never)}
            containerStyle={styles.actionButton}
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    opacity: 0.7,
    fontSize: 16,
  },
  content: {
    padding: 20,
  },
  card: {
    borderRadius: 12,
    marginBottom: 16,
    marginHorizontal: 0,
  },
  progressCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginVertical: 16,
  },
  progressCircleInner: {
    alignItems: 'center',
  },
  progressPercentage: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  progressLabel: {
    fontSize: 12,
    opacity: 0.7,
  },
  progressMessage: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statItem: {
    width: '48%',
    alignItems: 'center',
    paddingVertical: 16,
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
    textAlign: 'center',
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  achievementContent: {
    marginLeft: 12,
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  achievementSubtitle: {
    fontSize: 14,
    opacity: 0.6,
  },
  nextStepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  nextStepText: {
    fontSize: 16,
    marginLeft: 12,
    flex: 1,
  },
  actions: {
    marginTop: 8,
  },
  actionButton: {
    marginBottom: 12,
  },
});

export default ProgressScreen;
