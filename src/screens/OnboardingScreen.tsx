import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, Input, Card, Icon, Divider } from '@rneui/themed';
import CountryDropdown from '../components/CountryDropdown';
import { Country } from '../types';
import { colors, spacing, borderRadius } from '../constants/theme';

const OnboardingScreen: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    originCountry: '',
    destinationCountry: '',
  });

  const steps = [
    {
      title: 'Welcome to Migrate',
      subtitle: "Let's get started with your migration journey",
      icon: 'flight-takeoff',
    },
    {
      title: 'Personal Information',
      subtitle: 'Tell us about yourself',
      icon: 'person',
    },
    {
      title: 'Migration Details',
      subtitle: 'Where are you moving from and to?',
      icon: 'map',
    },
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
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
          <Card containerStyle={styles.card}>
            <Icon
              name={steps[0].icon}
              type="material"
              size={64}
              color={colors.primary}
              style={styles.icon}
            />
            <Text h3 style={styles.cardTitle}>
              {steps[0].title}
            </Text>
            <Text style={styles.cardSubtitle}>{steps[0].subtitle}</Text>
            <Text style={styles.description}>
              We'll help you create a personalized checklist for your
              international move.
            </Text>
          </Card>
        );

      case 1:
        return (
          <View style={styles.formContainer}>
            <Input
              label="First Name"
              value={formData.firstName}
              onChangeText={text =>
                setFormData({ ...formData, firstName: text })
              }
              placeholder="Enter your first name"
              leftIcon={<Icon name="person" size={20} color={colors.gray500} />}
            />
            <Input
              label="Last Name"
              value={formData.lastName}
              onChangeText={text =>
                setFormData({ ...formData, lastName: text })
              }
              placeholder="Enter your last name"
              leftIcon={<Icon name="person" size={20} color={colors.gray500} />}
            />
            <Input
              label="Email"
              value={formData.email}
              onChangeText={text => setFormData({ ...formData, email: text })}
              placeholder="Enter your email"
              keyboardType="email-address"
              leftIcon={<Icon name="email" size={20} color={colors.gray500} />}
            />
          </View>
        );

      case 2:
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
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    textAlign: 'center',
    opacity: 0.7,
    fontSize: 16,
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  progressDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginHorizontal: spacing.xs,
  },
  progressDotActive: {
    backgroundColor: colors.primary,
  },
  progressDotInactive: {
    backgroundColor: colors.gray200,
  },
  divider: {
    marginVertical: spacing.lg,
  },
  card: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginHorizontal: 0,
  },
  icon: {
    marginBottom: spacing.lg,
  },
  cardTitle: {
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  cardSubtitle: {
    textAlign: 'center',
    marginBottom: spacing.md,
    opacity: 0.7,
  },
  description: {
    textAlign: 'center',
    lineHeight: 24,
  },
  formContainer: {
    marginVertical: spacing.lg,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.xl,
  },
  backButton: {
    flex: 1,
    marginRight: spacing.sm,
  },
  nextButton: {
    flex: 2,
  },
});

export default OnboardingScreen;
