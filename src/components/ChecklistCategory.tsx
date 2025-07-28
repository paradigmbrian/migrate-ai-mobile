import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Icon } from '@rneui/themed';
import {
  ChecklistItem as ChecklistItemType,
  ChecklistCategory as CategoryType,
} from '../types';
import ChecklistItem from './ChecklistItem';

interface ChecklistCategoryProps {
  category: CategoryType;
  items: ChecklistItemType[];
  checklistId: string;
  onItemToggle?: () => void;
  onItemUpdate?: (updates: Partial<ChecklistItemType>) => void;
}

const ChecklistCategory: React.FC<ChecklistCategoryProps> = ({
  category,
  items,
  checklistId,
  onItemToggle,
  onItemUpdate,
}) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const completedItems = items.filter(item => item.isCompleted).length;
  const progress = items.length > 0 ? (completedItems / items.length) * 100 : 0;

  const getCategoryIcon = (category: CategoryType) => {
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

  const getCategoryColor = (category: CategoryType) => {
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

  const getCategoryTitle = (category: CategoryType) => {
    switch (category) {
      case 'pre-departure':
        return 'Pre-Departure';
      case 'arrival':
        return 'Arrival';
      case 'setup':
        return 'Setup';
      case 'legal':
        return 'Legal Requirements';
      case 'housing':
        return 'Housing';
      case 'work':
        return 'Work';
      case 'healthcare':
        return 'Healthcare';
      case 'education':
        return 'Education';
      case 'transportation':
        return 'Transportation';
      default:
        return category;
    }
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.header}
        onPress={() => setIsExpanded(!isExpanded)}
        activeOpacity={0.7}
      >
        <View style={styles.headerLeft}>
          <View
            style={[
              styles.categoryIcon,
              { backgroundColor: getCategoryColor(category) },
            ]}
          >
            <Icon name={getCategoryIcon(category)} size={20} color="#FFFFFF" />
          </View>
          <View style={styles.headerContent}>
            <Text style={styles.categoryTitle}>
              {getCategoryTitle(category)}
            </Text>
            <Text style={styles.itemCount}>
              {completedItems} of {items.length} completed
            </Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${progress}%`,
                    backgroundColor: getCategoryColor(category),
                  },
                ]}
              />
            </View>
            <Text style={styles.progressText}>{Math.round(progress)}%</Text>
          </View>
          <Icon
            name={isExpanded ? 'expand-less' : 'expand-more'}
            size={24}
            color="#6B7280"
          />
        </View>
      </TouchableOpacity>

      {isExpanded && (
        <View style={styles.content}>
          {items.map(item => (
            <ChecklistItem
              key={item.id}
              item={item}
              checklistId={checklistId}
              onToggle={onItemToggle}
              onUpdate={onItemUpdate}
            />
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    marginBottom: 8,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerContent: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  itemCount: {
    fontSize: 14,
    color: '#6B7280',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressContainer: {
    alignItems: 'center',
    marginRight: 12,
  },
  progressBar: {
    width: 60,
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    marginBottom: 4,
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
  },
  content: {
    paddingLeft: 16,
  },
});

export default ChecklistCategory;
