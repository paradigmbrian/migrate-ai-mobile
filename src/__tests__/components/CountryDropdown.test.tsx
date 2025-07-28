import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import CountryDropdown from '../../components/CountryDropdown';
import { Country } from '../../types';

describe('CountryDropdown', () => {
  const mockOnSelect = jest.fn();
  const defaultProps = {
    label: 'Test Country',
    value: '',
    onSelect: mockOnSelect,
    placeholder: 'Select a country',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with default props', () => {
    const { getByText, getByPlaceholderText } = render(
      <CountryDropdown {...defaultProps} />
    );

    expect(getByText('Test Country')).toBeTruthy();
    expect(getByPlaceholderText('Select a country')).toBeTruthy();
  });

  it('shows selected country name when value is provided', () => {
    const { getByText } = render(
      <CountryDropdown {...defaultProps} value="US" />
    );

    expect(getByText('United States')).toBeTruthy();
  });

  it('opens modal when input is pressed', async () => {
    const { getByPlaceholderText, getByText } = render(
      <CountryDropdown {...defaultProps} />
    );

    const input = getByPlaceholderText('Select a country');
    fireEvent.press(input);

    await waitFor(() => {
      expect(getByText('Select Country')).toBeTruthy();
    });
  });

  it('calls onSelect when a country is selected', async () => {
    const { getByPlaceholderText, getByText } = render(
      <CountryDropdown {...defaultProps} />
    );

    const input = getByPlaceholderText('Select a country');
    fireEvent.press(input);

    await waitFor(() => {
      expect(getByText('Select Country')).toBeTruthy();
    });

    const countryItem = getByText('United States');
    fireEvent.press(countryItem);

    expect(mockOnSelect).toHaveBeenCalledWith({
      code: 'US',
      name: 'United States',
      flag: '🇺🇸',
      region: 'North America',
    });
  });

  it('filters countries when search query is entered', async () => {
    const { getByPlaceholderText, getByText, queryByText } = render(
      <CountryDropdown {...defaultProps} />
    );

    const input = getByPlaceholderText('Select a country');
    fireEvent.press(input);

    await waitFor(() => {
      expect(getByText('Select Country')).toBeTruthy();
    });

    const searchInput = getByPlaceholderText('Search countries...');
    fireEvent.changeText(searchInput, 'Canada');

    expect(getByText('Canada')).toBeTruthy();
    expect(queryByText('United States')).toBeNull();
  });

  it('displays country flag and region in dropdown items', async () => {
    const { getByPlaceholderText, getByText } = render(
      <CountryDropdown {...defaultProps} />
    );

    const input = getByPlaceholderText('Select a country');
    fireEvent.press(input);

    await waitFor(() => {
      expect(getByText('Select Country')).toBeTruthy();
    });

    expect(getByText('🇺🇸')).toBeTruthy();
    expect(getByText('North America')).toBeTruthy();
  });
});
