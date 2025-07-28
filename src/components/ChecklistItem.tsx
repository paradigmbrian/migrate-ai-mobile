import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { Text, Icon, Button, Divider } from '@rneui/themed';
import { ChecklistItem as ChecklistItemType, Priority } from '../types';
import { useChecklistStore } from '../stores/checklistStore';

interface ChecklistItemProps {
  item: ChecklistItemType;
  checklistId: string;
  onToggle?: () => void;
  onUpdate?: (updates: Partial<ChecklistItemType>) => void;
}

const ChecklistItem: React.FC<ChecklistItemProps> = ({
  item,
  checklistId,
  onToggle,
  onUpdate,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [notes, setNotes] = useState(item.notes || '');
  const { toggleItem, updateItem } = useChecklistStore();

  const handleToggle = () => {
    toggleItem(checklistId, item.id);
    onToggle?.();
  };

  const handleSaveNotes = () => {
    updateItem(checklistId, item.id, { notes });
    onUpdate?.({ notes });
  };

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case 'critical':
        return '#DC2626';
      case 'high':
        return '#EA580C';
      case 'medium':
        return '#D97706';
      case 'low':
        return '#059669';
      default:
        return '#6B7280';
    }
  };

  const getPriorityIcon = (priority: Priority) => {
    switch (priority) {
      case 'critical':
        return 'error';
      case 'high':
        return 'warning';
      case 'medium':
        return 'info';
      case 'low':
        return 'check-circle';
      default:
        return 'help';
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.mainContent}
        onPress={() => setIsExpanded(!isExpanded)}
        activeOpacity={0.7}
      >
        <View style={styles.checkboxContainer}>
          <TouchableOpacity
            style={[
              styles.checkbox,
              item.isCompleted && styles.checkboxCompleted,
            ]}
            onPress={handleToggle}
            activeOpacity={0.7}
          >
            {item.isCompleted && (
              <Icon name="check" size={16} color="#FFFFFF" />
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <View style={styles.header}>
            <Text
              style={[styles.title, item.isCompleted && styles.titleCompleted]}
            >
              {item.title}
            </Text>
            <View style={styles.priorityContainer}>
              <Icon
                name={getPriorityIcon(item.priority)}
                size={16}
                color={getPriorityColor(item.priority)}
              />
              <Text
                style={[
                  styles.priorityText,
                  { color: getPriorityColor(item.priority) },
                ]}
              >
                {item.priority}
              </Text>
            </View>
          </View>

          <Text
            style={[
              styles.description,
              item.isCompleted && styles.descriptionCompleted,
            ]}
            numberOfLines={isExpanded ? undefined : 2}
          >
            {item.description}
          </Text>

          <View style={styles.metaInfo}>
            <View style={styles.metaItem}>
              <Icon name="schedule" size={14} color="#6B7280" />
              <Text style={styles.metaText}>
                {item.estimatedTime} day{item.estimatedTime !== 1 ? 's' : ''}
              </Text>
            </View>
            {item.requiredDocuments.length > 0 && (
              <View style={styles.metaItem}>
                <Icon name="description" size={14} color="#6B7280" />
                <Text style={styles.metaText}>
                  {item.requiredDocuments.length} document
                  {item.requiredDocuments.length !== 1 ? 's' : ''}
                </Text>
              </View>
            )}
          </View>
        </View>

        <Icon
          name={isExpanded ? 'expand-less' : 'expand-more'}
          size={20}
          color="#6B7280"
        />
      </TouchableOpacity>

      {isExpanded && (
        <View style={styles.expandedContent}>
          <Divider style={styles.divider} />

          {item.requiredDocuments.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Required Documents</Text>
              {item.requiredDocuments.map((doc, index) => (
                <View key={index} style={styles.documentItem}>
                  <Icon name="description" size={16} color="#6B7280" />
                  <Text style={styles.documentText}>{doc}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Notes</Text>
            <View style={styles.notesContainer}>
              <TextInput
                style={styles.notesInput}
                placeholder="Add your notes here..."
                value={notes}
                onChangeText={setNotes}
                multiline
                textAlignVertical="top"
              />
              <Button
                title="Save Notes"
                onPress={handleSaveNotes}
                size="sm"
                type="outline"
                containerStyle={styles.saveButton}
              />
            </View>
          </View>

          {item.completedAt && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Completed</Text>
              <Text style={styles.completedDate}>
                {new Date(item.completedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  mainContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
  },
  checkboxContainer: {
    marginRight: 12,
    marginTop: 2,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxCompleted: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  content: {
    flex: 1,
    marginRight: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
    marginRight: 8,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: '#6B7280',
  },
  priorityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 4,
    textTransform: 'capitalize',
  },
  description: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 8,
  },
  descriptionCompleted: {
    color: '#6B7280',
  },
  metaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  metaText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  expandedContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  divider: {
    marginVertical: 12,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  documentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  documentText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 8,
  },
  notesContainer: {
    marginTop: 8,
  },
  notesInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#374151',
    minHeight: 80,
    textAlignVertical: 'top',
    marginBottom: 8,
  },
  saveButton: {
    alignSelf: 'flex-end',
  },
  completedDate: {
    fontSize: 14,
    color: '#059669',
    fontWeight: '500',
  },
});

export default ChecklistItem;
