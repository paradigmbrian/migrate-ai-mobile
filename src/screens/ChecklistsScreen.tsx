import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Card, Button, Icon, FAB } from '@rneui/themed';
import { useNavigation } from '@react-navigation/native';
import { MainScreenProps } from '../navigation/types';
import { Checklist } from '../types';

const ChecklistsScreen: React.FC = () => {
  const navigation = useNavigation<MainScreenProps['navigation']>();
  const [checklists] = useState<Checklist[]>([
    {
      id: '1',
      userId: 'user1',
      originCountry: {
        code: 'US',
        name: 'United States',
        flag: '🇺🇸',
        region: 'North America',
      },
      destinationCountry: {
        code: 'CA',
        name: 'Canada',
        flag: '🇨🇦',
        region: 'North America',
      },
      items: [],
      progress: 65,
      totalItems: 20,
      completedItems: 13,
      estimatedCompletionTime: 45,
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-20'),
    },
    {
      id: '2',
      userId: 'user1',
      originCountry: { code: 'IN', name: 'India', flag: '🇮🇳', region: 'Asia' },
      destinationCountry: {
        code: 'AU',
        name: 'Australia',
        flag: '🇦🇺',
        region: 'Oceania',
      },
      items: [],
      progress: 25,
      totalItems: 18,
      completedItems: 4,
      estimatedCompletionTime: 90,
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-18'),
    },
  ]);

  const handleCreateChecklist = () => {
    navigation.navigate('Onboarding' as never);
  };

  const handleViewChecklist = (checklistId: string) => {
    navigation.navigate('Checklist' as never, { checklistId } as never);
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return '#10B981';
    if (progress >= 50) return '#F59E0B';
    return '#EF4444';
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text h2 style={styles.title}>
            My Checklists
          </Text>
          <Text style={styles.subtitle}>Track your migration progress</Text>
        </View>

        <View style={styles.content}>
          {checklists.length === 0 ? (
            <Card containerStyle={styles.emptyCard}>
              <Icon
                name="assignment"
                size={64}
                color="#6B7280"
                style={styles.emptyIcon}
              />
              <Text h4 style={styles.emptyTitle}>
                No Checklists Yet
              </Text>
              <Text style={styles.emptySubtitle}>
                Create your first migration checklist to get started
              </Text>
              <Button
                title="Create Checklist"
                onPress={handleCreateChecklist}
                containerStyle={styles.emptyButton}
              />
            </Card>
          ) : (
            checklists.map(checklist => (
              <TouchableOpacity
                key={checklist.id}
                onPress={() => handleViewChecklist(checklist.id)}
                style={styles.checklistCard}
              >
                <Card containerStyle={styles.card}>
                  <View style={styles.checklistHeader}>
                    <View style={styles.countryInfo}>
                      <Text style={styles.flag}>
                        {checklist.originCountry.flag}
                      </Text>
                      <Icon name="arrow-forward" size={16} color="#6B7280" />
                      <Text style={styles.flag}>
                        {checklist.destinationCountry.flag}
                      </Text>
                    </View>
                    <Text style={styles.checklistTitle}>
                      {checklist.originCountry.name} →{' '}
                      {checklist.destinationCountry.name}
                    </Text>
                  </View>

                  <View style={styles.progressSection}>
                    <View style={styles.progressHeader}>
                      <Text style={styles.progressText}>
                        {checklist.completedItems}/{checklist.totalItems}{' '}
                        completed
                      </Text>
                      <Text style={styles.progressPercentage}>
                        {checklist.progress}%
                      </Text>
                    </View>
                    <View style={styles.progressBar}>
                      <View
                        style={[
                          styles.progressFill,
                          {
                            width: `${checklist.progress}%`,
                            backgroundColor: getProgressColor(
                              checklist.progress
                            ),
                          },
                        ]}
                      />
                    </View>
                  </View>

                  <View style={styles.checklistFooter}>
                    <View style={styles.footerItem}>
                      <Icon name="schedule" size={16} color="#6B7280" />
                      <Text style={styles.footerText}>
                        {checklist.estimatedCompletionTime} days remaining
                      </Text>
                    </View>
                    <View style={styles.footerItem}>
                      <Icon name="update" size={16} color="#6B7280" />
                      <Text style={styles.footerText}>
                        Updated {formatDate(checklist.updatedAt)}
                      </Text>
                    </View>
                  </View>
                </Card>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>

      <FAB
        icon={{ name: 'add', color: 'white' }}
        color="#2563EB"
        placement="right"
        onPress={handleCreateChecklist}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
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
  emptyCard: {
    borderRadius: 12,
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    marginBottom: 16,
  },
  emptyTitle: {
    textAlign: 'center',
    marginBottom: 8,
  },
  emptySubtitle: {
    textAlign: 'center',
    opacity: 0.7,
    marginBottom: 24,
  },
  emptyButton: {
    width: '100%',
  },
  checklistCard: {
    marginBottom: 16,
  },
  card: {
    borderRadius: 12,
    marginHorizontal: 0,
  },
  checklistHeader: {
    marginBottom: 16,
  },
  countryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  flag: {
    fontSize: 24,
    marginHorizontal: 8,
  },
  checklistTitle: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  progressSection: {
    marginBottom: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressText: {
    fontSize: 14,
    opacity: 0.7,
  },
  progressPercentage: {
    fontSize: 14,
    fontWeight: '600',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  checklistFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    opacity: 0.6,
    marginLeft: 4,
  },
});

export default ChecklistsScreen;
