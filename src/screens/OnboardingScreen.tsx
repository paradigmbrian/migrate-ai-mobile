import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Button, Input, Icon, Divider } from '@rneui/themed';
import { useNavigation } from '@react-navigation/native';
import { OnboardingScreenProps } from '../navigation/types';
import CountryDropdown from '../components/CountryDropdown';
import { Country } from '../types';
import { useUserStore } from '../stores/userStore';
import { useChecklistStore } from '../stores/checklistStore';
import { ChecklistService } from '../services/checklistService';

const OnboardingScreen: React.FC = () => {
  const navigation = useNavigation<OnboardingScreenProps['navigation']>();
  const [currentStep, setCurrentStep] = useState(0);
  const [isCreatingChecklist, setIsCreatingChecklist] = useState(false);

  const { completeOnboarding, setLoading } = useUserStore();
  const { addChecklist, setCreating } = useChecklistStore();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    originCountry: '',
    destinationCountry: '',
    reasonForMoving: '',
  });

  const steps = [
    {
      title: 'Migration Details',
      subtitle: 'Where are you moving from and where are you going?',
      icon: 'map',
    },
    {
      title: 'Reason for Moving',
      subtitle: 'Why are you moving?',
      icon: 'question-answer',
    },
    {
      title: 'Personal Information',
      subtitle: 'Tell us about yourself',
      icon: 'person',
    },
  ];

  const movingReasons = [
    { id: 'work', label: 'Work', icon: 'work' },
    { id: 'family', label: 'Family', icon: 'family-restroom' },
    { id: 'education', label: 'Education', icon: 'school' },
    { id: 'retirement', label: 'Retirement', icon: 'elderly' },
    { id: 'adventure', label: 'Adventure/Lifestyle', icon: 'explore' },
    { id: 'other', label: 'Other', icon: 'more-horiz' },
  ];

  const handleNext = async () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete onboarding and create checklist
      await handleCompleteOnboarding();
    }
  };

  const handleCompleteOnboarding = async () => {
    try {
      setIsCreatingChecklist(true);
      setLoading(true);
      setCreating(true);

      // Complete user onboarding
      completeOnboarding(formData);

      // Create personalized checklist
      const user = useUserStore.getState().user;
      if (user) {
        const checklist = await ChecklistService.createChecklist(user);
        addChecklist(checklist);
      }

      // Navigate to welcome screen, which will then route to main app
      navigation.navigate('Welcome' as never);
    } catch (error) {
      console.error('Error completing onboarding:', error);
      // In a real app, show error message to user
    } finally {
      setIsCreatingChecklist(false);
      setLoading(false);
      setCreating(false);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <View style={styles.formContainer}>
            <CountryDropdown
              label="Moving From"
              value={formData.originCountry}
              onSelect={(country: Country) =>
                setFormData({ ...formData, originCountry: country.code })
              }
              placeholder="Select your current country"
              leftIconName="location-on"
            />
            <CountryDropdown
              label="Moving To"
              value={formData.destinationCountry}
              onSelect={(country: Country) =>
                setFormData({ ...formData, destinationCountry: country.code })
              }
              placeholder="Select your destination country"
              leftIconName="flight"
            />
          </View>
        );

      case 1:
        return (
          <View style={styles.formContainer}>
            <Text style={styles.reasonTitle}>Why are you moving?</Text>
            <View style={styles.reasonGrid}>
              {movingReasons.map(reason => (
                <TouchableOpacity
                  key={reason.id}
                  style={[
                    styles.reasonCard,
                    formData.reasonForMoving === reason.id &&
                      styles.reasonCardSelected,
                  ]}
                  onPress={() =>
                    setFormData({ ...formData, reasonForMoving: reason.id })
                  }
                >
                  <Icon
                    name={reason.icon}
                    size={32}
                    color={
                      formData.reasonForMoving === reason.id
                        ? '#FFFFFF'
                        : '#2563EB'
                    }
                    style={styles.reasonIcon}
                  />
                  <Text
                    style={[
                      styles.reasonLabel,
                      formData.reasonForMoving === reason.id &&
                        styles.reasonLabelSelected,
                    ]}
                  >
                    {reason.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );

      case 2:
        return (
          <View style={styles.formContainer}>
            <Input
              label="First Name"
              value={formData.firstName}
              onChangeText={text =>
                setFormData({ ...formData, firstName: text })
              }
              placeholder="Enter your first name"
              leftIcon={<Icon name="person" size={20} color="#6B7280" />}
            />
            <Input
              label="Last Name"
              value={formData.lastName}
              onChangeText={text =>
                setFormData({ ...formData, lastName: text })
              }
              placeholder="Enter your last name"
              leftIcon={<Icon name="person" size={20} color="#6B7280" />}
            />
            <Input
              label="Email"
              value={formData.email}
              onChangeText={text => setFormData({ ...formData, email: text })}
              placeholder="Enter your email"
              keyboardType="email-address"
              leftIcon={<Icon name="email" size={20} color="#6B7280" />}
            />
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text h2 style={styles.title}>
          {steps[currentStep].title}
        </Text>
        <Text style={styles.subtitle}>{steps[currentStep].subtitle}</Text>
      </View>

      <View style={styles.progressContainer}>
        {steps.map((_, index) => (
          <View
            key={index}
            style={[
              styles.progressDot,
              index <= currentStep
                ? styles.progressDotActive
                : styles.progressDotInactive,
            ]}
          />
        ))}
      </View>

      <Divider style={styles.divider} />

      {renderStepContent()}

      <View style={styles.buttonContainer}>
        {currentStep > 0 && (
          <Button
            title="Back"
            type="outline"
            onPress={handleBack}
            containerStyle={styles.backButton}
          />
        )}
        <Button
          title={currentStep === steps.length - 1 ? 'Create Checklist' : 'Next'}
          onPress={handleNext}
          containerStyle={styles.nextButton}
          loading={isCreatingChecklist}
          disabled={isCreatingChecklist}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 24,
    paddingBottom: 32,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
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
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
  },
  progressDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginHorizontal: 4,
  },
  progressDotActive: {
    backgroundColor: '#2563EB',
  },
  progressDotInactive: {
    backgroundColor: '#E5E7EB',
  },
  divider: {
    marginVertical: 24,
  },

  formContainer: {
    marginVertical: 24,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 32,
  },
  backButton: {
    flex: 1,
    marginRight: 8,
  },
  nextButton: {
    flex: 2,
  },
  reasonTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
  reasonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  reasonCard: {
    width: '48%',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  reasonCardSelected: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  reasonIcon: {
    marginBottom: 8,
  },
  reasonLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    textAlign: 'center',
  },
  reasonLabelSelected: {
    color: '#FFFFFF',
  },
});

export default OnboardingScreen;
