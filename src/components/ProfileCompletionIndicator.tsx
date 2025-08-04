import { Card, Text } from '@rneui/themed';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ProfileStatus } from '../services/profileService';

interface ProfileCompletionIndicatorProps {
  profileStatus: ProfileStatus;
  onSuggestionPress?: (suggestion: string) => void;
}

const ProfileCompletionIndicator: React.FC<ProfileCompletionIndicatorProps> = ({
  profileStatus,
  onSuggestionPress,
}) => {
  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return '#10B981'; // Green
    if (percentage >= 60) return '#F59E0B'; // Yellow
    if (percentage >= 40) return '#F97316'; // Orange
    return '#EF4444'; // Red
  };

  const getProgressText = (percentage: number) => {
    if (percentage === 100) return 'Profile Complete! 🎉';
    if (percentage >= 80) return 'Almost there!';
    if (percentage >= 60) return 'Good progress!';
    if (percentage >= 40) return 'Getting started';
    return "Let's get started!";
  };

  return (
    <Card containerStyle={styles.card}>
      <Card.Title style={styles.title}>Profile Completion</Card.Title>

      <View style={styles.progressContainer}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressText}>
            {getProgressText(profileStatus.completionPercentage)}
          </Text>
          <Text style={styles.percentageText}>
            {profileStatus.completionPercentage}%
          </Text>
        </View>

        <View style={styles.progressBarContainer}>
          <View style={styles.progressBarBackground}>
            <View
              style={[
                styles.progressBarFill,
                {
                  width: `${profileStatus.completionPercentage}%`,
                  backgroundColor: getProgressColor(
                    profileStatus.completionPercentage
                  ),
                },
              ]}
            />
          </View>
        </View>

        <Text style={styles.statsText}>
          {profileStatus.completedFields.length} of {profileStatus.totalFields}{' '}
          fields completed
        </Text>
      </View>

      {profileStatus.missingFields.length > 0 && (
        <View style={styles.missingFieldsContainer}>
          <Text style={styles.missingFieldsTitle}>Missing Information:</Text>
          {profileStatus.missingFields.map((field, index) => (
            <Text key={index} style={styles.missingField}>
              • {field}
            </Text>
          ))}
        </View>
      )}

      {profileStatus.suggestions.length > 0 && (
        <View style={styles.suggestionsContainer}>
          <Text style={styles.suggestionsTitle}>Suggestions:</Text>
          {profileStatus.suggestions.map((suggestion, index) => (
            <Text
              key={index}
              style={styles.suggestion}
              onPress={() => onSuggestionPress?.(suggestion)}
            >
              💡 {suggestion}
            </Text>
          ))}
        </View>
      )}

      {profileStatus.isComplete && (
        <View style={styles.completeContainer}>
          <Text style={styles.completeText}>
            🎉 Your profile is complete! You're all set to get the most out of
            Migrate.
          </Text>
        </View>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    marginHorizontal: 0,
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  progressContainer: {
    marginBottom: 20,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
  },
  percentageText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  progressBarContainer: {
    marginBottom: 8,
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  statsText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  missingFieldsContainer: {
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#FEF3C7',
    borderRadius: 8,
  },
  missingFieldsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#92400E',
    marginBottom: 8,
  },
  missingField: {
    fontSize: 14,
    color: '#92400E',
    marginBottom: 4,
  },
  suggestionsContainer: {
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#DBEAFE',
    borderRadius: 8,
  },
  suggestionsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E40AF',
    marginBottom: 8,
  },
  suggestion: {
    fontSize: 14,
    color: '#1E40AF',
    marginBottom: 6,
    lineHeight: 20,
  },
  completeContainer: {
    padding: 12,
    backgroundColor: '#D1FAE5',
    borderRadius: 8,
  },
  completeText: {
    fontSize: 14,
    color: '#065F46',
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default ProfileCompletionIndicator;
