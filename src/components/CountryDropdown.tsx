import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Modal,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Text, Input, Icon } from '@rneui/themed';
import { colors, typography, spacing, borderRadius } from '../constants/theme';
import { Country } from '../types';

interface CountryDropdownProps {
  label: string;
  value: string;
  onSelect: (country: Country) => void;
  placeholder: string;
  leftIconName?: string;
  errorMessage?: string;
}

const popularCountries: Country[] = [
  { code: 'US', name: 'United States', flag: '🇺🇸', region: 'North America' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦', region: 'North America' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', region: 'Europe' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺', region: 'Oceania' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪', region: 'Europe' },
  { code: 'FR', name: 'France', flag: '🇫🇷', region: 'Europe' },
  { code: 'NL', name: 'Netherlands', flag: '🇳🇱', region: 'Europe' },
  { code: 'SE', name: 'Sweden', flag: '🇸🇪', region: 'Europe' },
  { code: 'NO', name: 'Norway', flag: '🇳🇴', region: 'Europe' },
  { code: 'DK', name: 'Denmark', flag: '🇩🇰', region: 'Europe' },
  { code: 'CH', name: 'Switzerland', flag: '🇨🇭', region: 'Europe' },
  { code: 'NZ', name: 'New Zealand', flag: '🇳🇿', region: 'Oceania' },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬', region: 'Asia' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵', region: 'Asia' },
  { code: 'KR', name: 'South Korea', flag: '🇰🇷', region: 'Asia' },
];

const CountryDropdown: React.FC<CountryDropdownProps> = ({
  label,
  value,
  onSelect,
  placeholder,
  leftIconName,
  errorMessage,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const selectedCountry = popularCountries.find(
    country => country.code === value
  );

  const filteredCountries = popularCountries.filter(country =>
    country.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = (country: Country) => {
    onSelect(country);
    setIsVisible(false);
    setSearchQuery('');
  };

  const handleOpen = () => {
    setIsVisible(true);
  };

  const handleClose = () => {
    setIsVisible(false);
    setSearchQuery('');
  };

  const renderCountryItem = ({ item }: { item: Country }) => (
    <TouchableOpacity
      style={[
        styles.countryItem,
        value === item.code && styles.selectedCountryItem,
      ]}
      onPress={() => handleSelect(item)}
    >
      <View style={styles.countryInfo}>
        <Text style={styles.countryFlag}>{item.flag}</Text>
        <View style={styles.countryDetails}>
          <Text
            style={[
              styles.countryText,
              value === item.code && styles.selectedCountryText,
            ]}
          >
            {item.name}
          </Text>
          <Text style={styles.countryRegion}>{item.region}</Text>
        </View>
      </View>
      {value === item.code && (
        <Icon name="check" type="material" size={20} color={colors.primary} />
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleOpen} style={styles.inputContainer}>
        <Input
          label={label}
          value={selectedCountry?.name || ''}
          placeholder={placeholder}
          leftIcon={
            leftIconName ? (
              <Icon name={leftIconName} size={20} color={colors.gray500} />
            ) : undefined
          }
          rightIcon={
            <Icon
              name={isVisible ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
              type="material"
              size={24}
              color={colors.gray500}
            />
          }
          editable={false}
          errorMessage={errorMessage}
          containerStyle={styles.inputContainerStyle}
        />
      </TouchableOpacity>

      <Modal
        visible={isVisible}
        transparent
        animationType="slide"
        onRequestClose={handleClose}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text h4 style={styles.modalTitle}>
                Select Country
              </Text>
              <TouchableOpacity
                onPress={handleClose}
                style={styles.closeButton}
              >
                <Icon
                  name="close"
                  type="material"
                  size={24}
                  color={colors.gray500}
                />
              </TouchableOpacity>
            </View>

            <Input
              placeholder="Search countries..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              leftIcon={
                <Icon
                  name="search"
                  type="material"
                  size={20}
                  color={colors.gray500}
                />
              }
              containerStyle={styles.searchContainer}
            />

            <FlatList
              data={filteredCountries}
              renderItem={renderCountryItem}
              keyExtractor={item => item.code}
              style={styles.countryList}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  inputContainer: {
    width: '100%',
  },
  inputContainerStyle: {
    paddingHorizontal: 0,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: colors.black + '80',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: borderRadius.lg,
    borderTopRightRadius: borderRadius.lg,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  modalTitle: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
  closeButton: {
    padding: spacing.xs,
  },
  searchContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  countryList: {
    maxHeight: 400,
  },
  countryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  selectedCountryItem: {
    backgroundColor: colors.primary + '10',
  },
  countryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  countryFlag: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  countryDetails: {
    flex: 1,
  },
  countryText: {
    fontSize: typography.fontSize.base,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  selectedCountryText: {
    color: colors.primary,
    fontWeight: '600',
  },
  countryRegion: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
});

export default CountryDropdown;
