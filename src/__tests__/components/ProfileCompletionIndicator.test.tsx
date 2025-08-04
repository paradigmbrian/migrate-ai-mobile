import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';
import ProfileCompletionIndicator from '../../components/ProfileCompletionIndicator';
import { ProfileStatus } from '../../services/profileService';

const mockProfileStatus: ProfileStatus = {
  completionPercentage: 75,
  completedFields: ['First Name', 'Last Name', 'Email'],
  missingFields: ['Birthdate'],
  totalFields: 4,
  isComplete: false,
  suggestions: ['Add your birthdate to complete your profile'],
};

describe('ProfileCompletionIndicator', () => {
  it('renders correctly with profile status', () => {
    const { getByText } = render(
      <ProfileCompletionIndicator profileStatus={mockProfileStatus} />
    );

    expect(getByText('Profile Completion')).toBeTruthy();
    expect(getByText('Good progress!')).toBeTruthy();
    expect(getByText('75%')).toBeTruthy();
    expect(getByText('3 of 4 fields completed')).toBeTruthy();
    expect(getByText('Missing Information:')).toBeTruthy();
    expect(getByText('• Birthdate')).toBeTruthy();
    expect(getByText('Suggestions:')).toBeTruthy();
    expect(
      getByText('💡 Add your birthdate to complete your profile')
    ).toBeTruthy();
  });

  it('shows completion message when profile is 100% complete', () => {
    const completeStatus: ProfileStatus = {
      ...mockProfileStatus,
      completionPercentage: 100,
      completedFields: ['First Name', 'Last Name', 'Email', 'Birthdate'],
      missingFields: [],
      isComplete: true,
      suggestions: [],
    };

    const { getByText } = render(
      <ProfileCompletionIndicator profileStatus={completeStatus} />
    );

    expect(getByText('Profile Complete! 🎉')).toBeTruthy();
    expect(
      getByText(
        "🎉 Your profile is complete! You're all set to get the most out of Migrate."
      )
    ).toBeTruthy();
  });

  it('calls onSuggestionPress when suggestion is pressed', () => {
    const mockOnSuggestionPress = jest.fn();
    const { getByText } = render(
      <ProfileCompletionIndicator
        profileStatus={mockProfileStatus}
        onSuggestionPress={mockOnSuggestionPress}
      />
    );

    const suggestionText = getByText(
      '💡 Add your birthdate to complete your profile'
    );
    fireEvent.press(suggestionText);

    expect(mockOnSuggestionPress).toHaveBeenCalledWith(
      'Add your birthdate to complete your profile'
    );
  });

  it('does not show missing fields when all fields are complete', () => {
    const completeStatus: ProfileStatus = {
      ...mockProfileStatus,
      completionPercentage: 100,
      completedFields: ['First Name', 'Last Name', 'Email', 'Birthdate'],
      missingFields: [],
      isComplete: true,
      suggestions: [],
    };

    const { queryByText } = render(
      <ProfileCompletionIndicator profileStatus={completeStatus} />
    );

    expect(queryByText('Missing Information:')).toBeNull();
  });

  it('does not show suggestions when no suggestions are provided', () => {
    const statusWithoutSuggestions: ProfileStatus = {
      ...mockProfileStatus,
      suggestions: [],
    };

    const { queryByText } = render(
      <ProfileCompletionIndicator profileStatus={statusWithoutSuggestions} />
    );

    expect(queryByText('Suggestions:')).toBeNull();
  });
});
