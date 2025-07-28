import React, { useState, useMemo } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Icon, Input, Button, Chip } from '@rneui/themed';
import { useRoute, useNavigation } from '@react-navigation/native';
import { ChecklistDetailScreenProps } from '../navigation/types';
import { useChecklistStore } from '../stores/checklistStore';
import {
  ChecklistCategory as CategoryType,
  ChecklistItem as ChecklistItemType,
} from '../types';
import ChecklistCategory from '../components/ChecklistCategory';

const ChecklistDetailScreen: React.FC = () => {
  const route = useRoute();
  const navigation = useNavigation<ChecklistDetailScreenProps['navigation']>();
  const { checklistId } = route.params as { checklistId: string };

  const { checklists, setCurrentChecklist } = useChecklistStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    CategoryType | 'all'
  >('all');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');

  // Find the current checklist
  const checklist = useMemo(() => {
    return checklists.find(c => c.id === checklistId);
  }, [checklists, checklistId]);

  // Set current checklist in effect to avoid render-time state updates
  React.useEffect(() => {
    if (checklist) {
      setCurrentChecklist(checklist);
    }
  }, [checklist, setCurrentChecklist]);

  // Filter items based on search and filters
  const filteredItems = useMemo(() => {
    if (!checklist) return [];

    let items = checklist.items;

    // Filter by search query
    if (searchQuery) {
      items = items.filter(
        item =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      items = items.filter(item => item.category === selectedCategory);
    }

    // Filter by priority
    if (selectedPriority !== 'all') {
      items = items.filter(item => item.priority === selectedPriority);
    }

    return items;
  }, [checklist, searchQuery, selectedCategory, selectedPriority]);

  // Group items by category
  const groupedItems = useMemo(() => {
    const groups: Record<CategoryType, ChecklistItemType[]> = {
      'pre-departure': [],
      arrival: [],
      setup: [],
      legal: [],
      housing: [],
      work: [],
      healthcare: [],
      education: [],
      transportation: [],
    };

    filteredItems.forEach(item => {
      if (groups[item.category]) {
        groups[item.category].push(item);
      }
    });

    return groups;
  }, [filteredItems]);

  // Get all categories that have items
  const categoriesWithItems = useMemo(() => {
    return Object.entries(groupedItems)
      .filter(([_, items]) => items.length > 0)
      .map(([category]) => category as CategoryType);
  }, [groupedItems]);

  const handleItemToggle = () => {
    // Progress will be automatically updated by the store
  };

  const handleItemUpdate = () => {
    // Updates will be automatically saved by the store
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedPriority('all');
  };

  if (!checklist) {
    return (
      <View style={styles.container}>
        <Card containerStyle={styles.errorCard}>
          <Icon name="error" size={64} color="#EF4444" />
          <Text h4 style={styles.errorTitle}>
            Checklist Not Found
          </Text>
          <Text style={styles.errorSubtitle}>
            The checklist you're looking for doesn't exist.
          </Text>
          <Button
            title="Go Back"
            onPress={() => navigation.goBack()}
            containerStyle={styles.errorButton}
          />
        </Card>
      </View>
    );
  }

  const completedItems = checklist.items.filter(
    item => item.isCompleted
  ).length;
  const totalItems = checklist.items.length;
  const progress = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.countryInfo}>
            <Text style={styles.flag}>{checklist.originCountry.flag}</Text>
            <Icon name="arrow-forward" size={20} color="#6B7280" />
            <Text style={styles.flag}>{checklist.destinationCountry.flag}</Text>
          </View>
          <Text h3 style={styles.title}>
            {checklist.originCountry.name} → {checklist.destinationCountry.name}
          </Text>
          <Text style={styles.subtitle}>Migration Checklist</Text>
        </View>

        {/* Progress Overview */}
        <Card containerStyle={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text h4 style={styles.progressTitle}>
              Overall Progress
            </Text>
            <Text style={styles.progressPercentage}>
              {Math.round(progress)}%
            </Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <View style={styles.progressStats}>
            <View style={styles.statItem}>
              <Icon name="check-circle" size={20} color="#10B981" />
              <Text style={styles.statText}>{completedItems} completed</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="pending" size={20} color="#F59E0B" />
              <Text style={styles.statText}>
                {totalItems - completedItems} remaining
              </Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="schedule" size={20} color="#6B7280" />
              <Text style={styles.statText}>
                {checklist.estimatedCompletionTime} days
              </Text>
            </View>
          </View>
        </Card>

        {/* Search and Filters */}
        <Card containerStyle={styles.filtersCard}>
          <Input
            placeholder="Search items..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            leftIcon={<Icon name="search" size={20} color="#6B7280" />}
            containerStyle={styles.searchContainer}
          />

          <View style={styles.filterSection}>
            <Text style={styles.filterTitle}>Category</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.chipContainer}>
                <Chip
                  title="All"
                  type={selectedCategory === 'all' ? 'solid' : 'outline'}
                  onPress={() => setSelectedCategory('all')}
                  containerStyle={styles.chip}
                />
                {categoriesWithItems.map(category => (
                  <Chip
                    key={category}
                    title={category.replace('-', ' ')}
                    type={selectedCategory === category ? 'solid' : 'outline'}
                    onPress={() => setSelectedCategory(category)}
                    containerStyle={styles.chip}
                  />
                ))}
              </View>
            </ScrollView>
          </View>

          <View style={styles.filterSection}>
            <Text style={styles.filterTitle}>Priority</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.chipContainer}>
                <Chip
                  title="All"
                  type={selectedPriority === 'all' ? 'solid' : 'outline'}
                  onPress={() => setSelectedPriority('all')}
                  containerStyle={styles.chip}
                />
                <Chip
                  title="Critical"
                  type={selectedPriority === 'critical' ? 'solid' : 'outline'}
                  onPress={() => setSelectedPriority('critical')}
                  containerStyle={styles.chip}
                />
                <Chip
                  title="High"
                  type={selectedPriority === 'high' ? 'solid' : 'outline'}
                  onPress={() => setSelectedPriority('high')}
                  containerStyle={styles.chip}
                />
                <Chip
                  title="Medium"
                  type={selectedPriority === 'medium' ? 'solid' : 'outline'}
                  onPress={() => setSelectedPriority('medium')}
                  containerStyle={styles.chip}
                />
                <Chip
                  title="Low"
                  type={selectedPriority === 'low' ? 'solid' : 'outline'}
                  onPress={() => setSelectedPriority('low')}
                  containerStyle={styles.chip}
                />
              </View>
            </ScrollView>
          </View>

          {(searchQuery ||
            selectedCategory !== 'all' ||
            selectedPriority !== 'all') && (
            <Button
              title="Clear Filters"
              onPress={clearFilters}
              type="outline"
              size="sm"
              containerStyle={styles.clearButton}
            />
          )}
        </Card>

        {/* Checklist Items by Category */}
        <View style={styles.content}>
          {categoriesWithItems.length > 0 ? (
            categoriesWithItems.map(category => (
              <ChecklistCategory
                key={category}
                category={category}
                items={groupedItems[category]}
                checklistId={checklistId}
                onItemToggle={handleItemToggle}
                onItemUpdate={handleItemUpdate}
              />
            ))
          ) : (
            <Card containerStyle={styles.emptyCard}>
              <Icon name="search-off" size={64} color="#6B7280" />
              <Text h4 style={styles.emptyTitle}>
                No Items Found
              </Text>
              <Text style={styles.emptySubtitle}>
                Try adjusting your search or filters to see more items.
              </Text>
            </Card>
          )}
        </View>
      </ScrollView>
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
    alignItems: 'center',
  },
  countryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  flag: {
    fontSize: 32,
    marginHorizontal: 8,
  },
  title: {
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    textAlign: 'center',
    color: '#6B7280',
    fontSize: 16,
  },
  progressCard: {
    margin: 16,
    borderRadius: 12,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  progressPercentage: {
    fontSize: 24,
    fontWeight: '700',
    color: '#10B981',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    marginBottom: 16,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 4,
  },
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statText: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  filtersCard: {
    margin: 16,
    borderRadius: 12,
  },
  searchContainer: {
    marginBottom: 16,
  },
  filterSection: {
    marginBottom: 16,
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  chipContainer: {
    flexDirection: 'row',
  },
  chip: {
    marginRight: 8,
  },
  clearButton: {
    marginTop: 8,
  },
  content: {
    padding: 16,
  },
  errorCard: {
    margin: 20,
    borderRadius: 12,
    alignItems: 'center',
    padding: 40,
  },
  errorTitle: {
    textAlign: 'center',
    marginBottom: 8,
  },
  errorSubtitle: {
    textAlign: 'center',
    color: '#6B7280',
    marginBottom: 20,
  },
  errorButton: {
    marginTop: 16,
  },
  emptyCard: {
    margin: 20,
    borderRadius: 12,
    alignItems: 'center',
    padding: 40,
  },
  emptyTitle: {
    textAlign: 'center',
    marginBottom: 8,
  },
  emptySubtitle: {
    textAlign: 'center',
    color: '#6B7280',
  },
});

export default ChecklistDetailScreen;
