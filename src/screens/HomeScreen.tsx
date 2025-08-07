import { useNavigation } from '@react-navigation/native';
import { Button, Card, Icon, Text } from '@rneui/themed';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { MainScreenProps } from '../navigation/types';
import { useChecklistStore } from '../stores/checklistStore';
import { useUserStore } from '../stores/userStore';

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<MainScreenProps['navigation']>();
  const { user } = useUserStore();
  const { checklists, progressStats } = useChecklistStore();

  const handleCreateChecklist = () => {
    // Navigate to checklists screen to create a new checklist
    navigation.navigate('Checklists' as never);
  };

  const handleViewProgress = () => {
    navigation.navigate('Progress' as never);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text h2 style={styles.title}>
          Welcome back, {user?.firstName || 'there'}!
        </Text>
        <Text style={styles.subtitle}>
          Your personalized migration journey starts here
        </Text>
      </View>

      <View style={styles.content}>
        {/* Quick Actions */}
        <Card containerStyle={styles.card}>
          <Card.Title>Quick Actions</Card.Title>
          <View style={styles.actionButtons}>
            <Button
              title="Create New Checklist"
              icon={
                <Icon
                  name="add"
                  size={20}
                  color="white"
                  style={{ marginRight: 10 }}
                />
              }
              onPress={handleCreateChecklist}
              containerStyle={styles.actionButton}
            />
            <Button
              title="View Progress"
              type="outline"
              icon={
                <Icon
                  name="trending-up"
                  size={20}
                  color="#2563EB"
                  style={{ marginRight: 10 }}
                />
              }
              onPress={handleViewProgress}
              containerStyle={styles.actionButton}
            />
          </View>
        </Card>

        {/* Recent Activity */}
        <Card containerStyle={styles.card}>
          <Card.Title>Recent Activity</Card.Title>
          {checklists.length > 0 ? (
            <>
              <View style={styles.activityItem}>
                <Icon name="assignment" color="#2563EB" size={24} />
                <View style={styles.activityContent}>
                  <Text style={styles.activityTitle}>
                    {checklists[0].originCountry.name} →{' '}
                    {checklists[0].destinationCountry.name}
                  </Text>
                  <Text style={styles.activitySubtitle}>
                    {checklists[0].progress}% complete
                  </Text>
                </View>
              </View>
              <View style={styles.activityItem}>
                <Icon name="check-circle" color="#10B981" size={24} />
                <View style={styles.activityContent}>
                  <Text style={styles.activityTitle}>
                    {progressStats.completedItems} items completed
                  </Text>
                  <Text style={styles.activitySubtitle}>
                    {progressStats.totalItems} total items
                  </Text>
                </View>
              </View>
            </>
          ) : (
            <Text style={styles.noActivityText}>
              No checklists yet. Create your first one to get started!
            </Text>
          )}
        </Card>

        {/* Tips */}
        <Card containerStyle={styles.card}>
          <Card.Title>Migration Tips</Card.Title>
          <Text style={styles.tipText}>
            • Start with the most critical items first{'\n'}• Keep all documents
            organized{'\n'}• Set reminders for important deadlines{'\n'}• Check
            for policy updates regularly
          </Text>
        </Card>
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
  actionButtons: {
    gap: 12,
  },
  actionButton: {
    marginBottom: 8,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  activityContent: {
    marginLeft: 12,
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  activitySubtitle: {
    fontSize: 14,
    opacity: 0.6,
  },
  tipText: {
    lineHeight: 24,
    fontSize: 16,
  },
  noActivityText: {
    textAlign: 'center',
    opacity: 0.7,
    fontSize: 16,
    fontStyle: 'italic',
  },
});

export default HomeScreen;
