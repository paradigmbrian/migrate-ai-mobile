import { Card, Divider, Icon, Text } from '@rneui/themed';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'checklist' | 'progress' | 'technical';
}

const FAQ_DATA: FAQItem[] = [
  // General Questions
  {
    id: 'what-is-migrate',
    question: 'What is MigrateAI?',
    answer:
      'MigrateAI is a mobile app that helps you create personalized migration checklists for international relocation. It provides step-by-step guidance based on your specific origin and destination countries.',
    category: 'general',
  },
  {
    id: 'how-it-works',
    question: 'How does the checklist generation work?',
    answer:
      'Our AI analyzes your migration details (origin country, destination country, personal circumstances) to generate a customized checklist of legal requirements, documents, and steps needed for your move.',
    category: 'general',
  },
  {
    id: 'data-accuracy',
    question: 'How accurate is the information?',
    answer:
      'We source information from official government websites and immigration authorities. However, immigration policies change frequently, so we recommend double-checking with official sources for the most current requirements.',
    category: 'general',
  },

  // Checklist Questions
  {
    id: 'checklist-categories',
    question: 'What are the different checklist categories?',
    answer:
      'Checklists are organized into categories like Pre-Departure (visas, documents), Arrival (immigration, customs), and Setup (housing, banking, healthcare) to help you tackle tasks in the right order.',
    category: 'checklist',
  },
  {
    id: 'add-custom-items',
    question: 'Can I add my own checklist items?',
    answer:
      "Currently, checklists are generated automatically based on your profile. We're working on custom item functionality for future updates.",
    category: 'checklist',
  },
  {
    id: 'checklist-sharing',
    question: 'Can I share my checklist with family members?',
    answer:
      'Yes! You can share your progress and checklist items with family members through the progress sharing feature in the Progress tab.',
    category: 'checklist',
  },

  // Progress Questions
  {
    id: 'progress-tracking',
    question: 'How does progress tracking work?',
    answer:
      'Progress is calculated based on completed checklist items. You can track overall progress, category-specific progress, and maintain streaks by completing tasks regularly.',
    category: 'progress',
  },
  {
    id: 'achievements',
    question: 'What are achievements and how do I earn them?',
    answer:
      'Achievements are rewards for reaching milestones like completing your first item, maintaining streaks, or reaching progress percentages. They help motivate you throughout your migration journey.',
    category: 'progress',
  },
  {
    id: 'streak-system',
    question: 'How does the streak system work?',
    answer:
      'A streak is maintained by completing at least one checklist item each day. Longer streaks earn special achievements and help you stay motivated and consistent.',
    category: 'progress',
  },

  // Technical Questions
  {
    id: 'offline-support',
    question: 'Does the app work offline?',
    answer:
      "Yes! Once you've created your checklist, you can view and update it offline. Progress and changes will sync when you're back online.",
    category: 'technical',
  },
  {
    id: 'data-privacy',
    question: 'How is my data protected?',
    answer:
      'We take data privacy seriously. Your personal information is encrypted and stored securely. We never share your data with third parties without your explicit consent.',
    category: 'technical',
  },
  {
    id: 'account-recovery',
    question: 'What if I lose access to my account?',
    answer:
      'Contact our support team with your email address. We can help you recover your account and restore your migration progress.',
    category: 'technical',
  },
];

const HelpScreen: React.FC = () => {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Questions', icon: 'help' },
    { id: 'general', label: 'General', icon: 'info' },
    { id: 'checklist', label: 'Checklists', icon: 'checklist' },
    { id: 'progress', label: 'Progress', icon: 'trending-up' },
    { id: 'technical', label: 'Technical', icon: 'settings' },
  ];

  const filteredFAQ =
    selectedCategory === 'all'
      ? FAQ_DATA
      : FAQ_DATA.filter(item => item.category === selectedCategory);

  const toggleItem = (itemId: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedItems(newExpanded);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'general':
        return 'info';
      case 'checklist':
        return 'checklist';
      case 'progress':
        return 'trending-up';
      case 'technical':
        return 'settings';
      default:
        return 'help';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'general':
        return '#3B82F6';
      case 'checklist':
        return '#10B981';
      case 'progress':
        return '#F59E0B';
      case 'technical':
        return '#8B5CF6';
      default:
        return '#6B7280';
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text h2 style={styles.title}>
          Help & FAQ
        </Text>
        <Text style={styles.subtitle}>
          Find answers to common questions about MigrateAI
        </Text>
      </View>

      {/* Quick Contact */}
      <Card containerStyle={styles.contactCard}>
        <View style={styles.contactContent}>
          <Icon name="support-agent" size={32} color="#3B82F6" />
          <View style={styles.contactText}>
            <Text style={styles.contactTitle}>Need More Help?</Text>
            <Text style={styles.contactDescription}>
              Can't find what you're looking for? Contact our support team.
            </Text>
          </View>
        </View>
        <TouchableOpacity style={styles.contactButton}>
          <Text style={styles.contactButtonText}>Contact Support</Text>
        </TouchableOpacity>
      </Card>

      {/* Category Filters */}
      <View style={styles.categoryContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map(category => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryChip,
                selectedCategory === category.id && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Icon
                name={category.icon}
                size={16}
                color={selectedCategory === category.id ? '#FFFFFF' : '#6B7280'}
              />
              <Text
                style={[
                  styles.categoryChipText,
                  selectedCategory === category.id &&
                    styles.categoryChipTextActive,
                ]}
              >
                {category.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* FAQ Items */}
      <View style={styles.faqContainer}>
        {filteredFAQ.map(item => (
          <Card key={item.id} containerStyle={styles.faqCard}>
            <TouchableOpacity
              style={styles.faqHeader}
              onPress={() => toggleItem(item.id)}
              activeOpacity={0.7}
            >
              <View style={styles.faqQuestionContainer}>
                <Icon
                  name={getCategoryIcon(item.category)}
                  size={20}
                  color={getCategoryColor(item.category)}
                  style={styles.categoryIcon}
                />
                <Text style={styles.faqQuestion}>{item.question}</Text>
              </View>
              <Icon
                name={
                  expandedItems.has(item.id) ? 'expand-less' : 'expand-more'
                }
                size={24}
                color="#6B7280"
              />
            </TouchableOpacity>

            {expandedItems.has(item.id) && (
              <View style={styles.faqAnswerContainer}>
                <Divider style={styles.divider} />
                <Text style={styles.faqAnswer}>{item.answer}</Text>
              </View>
            )}
          </Card>
        ))}
      </View>

      {/* Additional Resources */}
      <Card containerStyle={styles.resourcesCard}>
        <Text h4 style={styles.resourcesTitle}>
          Additional Resources
        </Text>
        <View style={styles.resourcesList}>
          <TouchableOpacity style={styles.resourceItem}>
            <Icon name="description" size={24} color="#3B82F6" />
            <Text style={styles.resourceText}>User Guide</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.resourceItem}>
            <Icon name="video-library" size={24} color="#10B981" />
            <Text style={styles.resourceText}>Video Tutorials</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.resourceItem}>
            <Icon name="forum" size={24} color="#F59E0B" />
            <Text style={styles.resourceText}>Community Forum</Text>
          </TouchableOpacity>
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
  header: {
    padding: 24,
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    color: '#6B7280',
    fontSize: 16,
  },
  contactCard: {
    margin: 16,
    borderRadius: 12,
  },
  contactContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  contactText: {
    flex: 1,
    marginLeft: 12,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  contactDescription: {
    fontSize: 14,
    color: '#6B7280',
  },
  contactButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  contactButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  categoryContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  categoryChipActive: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  categoryChipText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  categoryChipTextActive: {
    color: '#FFFFFF',
  },
  faqContainer: {
    paddingHorizontal: 16,
  },
  faqCard: {
    marginBottom: 12,
    borderRadius: 12,
    padding: 0,
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  faqQuestionContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIcon: {
    marginRight: 12,
  },
  faqQuestion: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  faqAnswerContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  divider: {
    marginBottom: 12,
  },
  faqAnswer: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  resourcesCard: {
    margin: 16,
    borderRadius: 12,
  },
  resourcesTitle: {
    marginBottom: 16,
  },
  resourcesList: {
    gap: 16,
  },
  resourceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  resourceText: {
    marginLeft: 12,
    fontSize: 16,
    color: '#111827',
    fontWeight: '500',
  },
});

export default HelpScreen;
