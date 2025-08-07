import { Button, Icon, Input, Text } from '@rneui/themed';
import React, { useState } from 'react';
import {
  FlatList,
  Modal,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { Country } from '../types';

interface CountryDropdownProps {
  label: string;
  value: string;
  onSelect: (country: Country) => void;
  placeholder: string;
  leftIconName?: string;
  error?: string;
}

const countries: Country[] = [
  { code: 'US', name: 'United States', flag: '🇺🇸', region: 'North America' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦', region: 'North America' },
  { code: 'UK', name: 'United Kingdom', flag: '🇬🇧', region: 'Europe' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺', region: 'Oceania' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪', region: 'Europe' },
  { code: 'FR', name: 'France', flag: '🇫🇷', region: 'Europe' },
  { code: 'NL', name: 'Netherlands', flag: '🇳🇱', region: 'Europe' },
  { code: 'SE', name: 'Sweden', flag: '🇸🇪', region: 'Europe' },
  { code: 'NO', name: 'Norway', flag: '🇳🇴', region: 'Europe' },
  { code: 'DK', name: 'Denmark', flag: '🇩🇰', region: 'Europe' },
  { code: 'CH', name: 'Switzerland', flag: '🇨🇭', region: 'Europe' },
  { code: 'AT', name: 'Austria', flag: '🇦🇹', region: 'Europe' },
  { code: 'BE', name: 'Belgium', flag: '🇧🇪', region: 'Europe' },
  { code: 'IE', name: 'Ireland', flag: '🇮🇪', region: 'Europe' },
  { code: 'NZ', name: 'New Zealand', flag: '🇳🇿', region: 'Oceania' },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬', region: 'Asia' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵', region: 'Asia' },
  { code: 'KR', name: 'South Korea', flag: '🇰🇷', region: 'Asia' },
  { code: 'IN', name: 'India', flag: '🇮🇳', region: 'Asia' },
  { code: 'CN', name: 'China', flag: '🇨🇳', region: 'Asia' },
  { code: 'BR', name: 'Brazil', flag: '🇧🇷', region: 'South America' },
  { code: 'MX', name: 'Mexico', flag: '🇲🇽', region: 'North America' },
  { code: 'AR', name: 'Argentina', flag: '🇦🇷', region: 'South America' },
  { code: 'ZA', name: 'South Africa', flag: '🇿🇦', region: 'Africa' },
  { code: 'NG', name: 'Nigeria', flag: '🇳🇬', region: 'Africa' },
  { code: 'EG', name: 'Egypt', flag: '🇪🇬', region: 'Africa' },
  { code: 'KE', name: 'Kenya', flag: '🇰🇪', region: 'Africa' },
  { code: 'MA', name: 'Morocco', flag: '🇲🇦', region: 'Africa' },
  { code: 'TR', name: 'Turkey', flag: '🇹🇷', region: 'Europe' },
  { code: 'IL', name: 'Israel', flag: '🇮🇱', region: 'Asia' },
  { code: 'AE', name: 'United Arab Emirates', flag: '🇦🇪', region: 'Asia' },
  { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦', region: 'Asia' },
  { code: 'QA', name: 'Qatar', flag: '🇶🇦', region: 'Asia' },
  { code: 'KW', name: 'Kuwait', flag: '🇰🇼', region: 'Asia' },
  { code: 'BH', name: 'Bahrain', flag: '🇧🇭', region: 'Asia' },
  { code: 'OM', name: 'Oman', flag: '🇴🇲', region: 'Asia' },
  { code: 'JO', name: 'Jordan', flag: '🇯🇴', region: 'Asia' },
  { code: 'LB', name: 'Lebanon', flag: '🇱🇧', region: 'Asia' },
  { code: 'CY', name: 'Cyprus', flag: '🇨🇾', region: 'Europe' },
  { code: 'MT', name: 'Malta', flag: '🇲🇹', region: 'Europe' },
  { code: 'IS', name: 'Iceland', flag: '🇮🇸', region: 'Europe' },
  { code: 'FI', name: 'Finland', flag: '🇫🇮', region: 'Europe' },
  { code: 'PL', name: 'Poland', flag: '🇵🇱', region: 'Europe' },
  { code: 'CZ', name: 'Czech Republic', flag: '🇨🇿', region: 'Europe' },
  { code: 'HU', name: 'Hungary', flag: '🇭🇺', region: 'Europe' },
  { code: 'RO', name: 'Romania', flag: '🇷🇴', region: 'Europe' },
  { code: 'BG', name: 'Bulgaria', flag: '🇧🇬', region: 'Europe' },
  { code: 'HR', name: 'Croatia', flag: '🇭🇷', region: 'Europe' },
  { code: 'SI', name: 'Slovenia', flag: '🇸🇮', region: 'Europe' },
  { code: 'SK', name: 'Slovakia', flag: '🇸🇰', region: 'Europe' },
  { code: 'LT', name: 'Lithuania', flag: '🇱🇹', region: 'Europe' },
  { code: 'LV', name: 'Latvia', flag: '🇱🇻', region: 'Europe' },
  { code: 'EE', name: 'Estonia', flag: '🇪🇪', region: 'Europe' },
  { code: 'GR', name: 'Greece', flag: '🇬🇷', region: 'Europe' },
  { code: 'PT', name: 'Portugal', flag: '🇵🇹', region: 'Europe' },
  { code: 'ES', name: 'Spain', flag: '🇪🇸', region: 'Europe' },
  { code: 'IT', name: 'Italy', flag: '🇮🇹', region: 'Europe' },
  { code: 'RU', name: 'Russia', flag: '🇷🇺', region: 'Europe' },
  { code: 'UA', name: 'Ukraine', flag: '🇺🇦', region: 'Europe' },
  { code: 'BY', name: 'Belarus', flag: '🇧🇾', region: 'Europe' },
  { code: 'MD', name: 'Moldova', flag: '🇲🇩', region: 'Europe' },
  { code: 'GE', name: 'Georgia', flag: '🇬🇪', region: 'Europe' },
  { code: 'AM', name: 'Armenia', flag: '🇦🇲', region: 'Europe' },
  { code: 'AZ', name: 'Azerbaijan', flag: '🇦🇿', region: 'Europe' },
  { code: 'KZ', name: 'Kazakhstan', flag: '🇰🇿', region: 'Asia' },
  { code: 'UZ', name: 'Uzbekistan', flag: '🇺🇿', region: 'Asia' },
  { code: 'KG', name: 'Kyrgyzstan', flag: '🇰🇬', region: 'Asia' },
  { code: 'TJ', name: 'Tajikistan', flag: '🇹🇯', region: 'Asia' },
  { code: 'TM', name: 'Turkmenistan', flag: '🇹🇲', region: 'Asia' },
  { code: 'MN', name: 'Mongolia', flag: '🇲🇳', region: 'Asia' },
  { code: 'VN', name: 'Vietnam', flag: '🇻🇳', region: 'Asia' },
  { code: 'TH', name: 'Thailand', flag: '🇹🇭', region: 'Asia' },
  { code: 'MY', name: 'Malaysia', flag: '🇲🇾', region: 'Asia' },
  { code: 'ID', name: 'Indonesia', flag: '🇮🇩', region: 'Asia' },
  { code: 'PH', name: 'Philippines', flag: '🇵🇭', region: 'Asia' },
  { code: 'MM', name: 'Myanmar', flag: '🇲🇲', region: 'Asia' },
  { code: 'LA', name: 'Laos', flag: '🇱🇦', region: 'Asia' },
  { code: 'KH', name: 'Cambodia', flag: '🇰🇭', region: 'Asia' },
  { code: 'BD', name: 'Bangladesh', flag: '🇧🇩', region: 'Asia' },
  { code: 'PK', name: 'Pakistan', flag: '🇵🇰', region: 'Asia' },
  { code: 'LK', name: 'Sri Lanka', flag: '🇱🇰', region: 'Asia' },
  { code: 'NP', name: 'Nepal', flag: '🇳🇵', region: 'Asia' },
  { code: 'BT', name: 'Bhutan', flag: '🇧🇹', region: 'Asia' },
  { code: 'MV', name: 'Maldives', flag: '🇲🇻', region: 'Asia' },
  { code: 'AF', name: 'Afghanistan', flag: '🇦🇫', region: 'Asia' },
  { code: 'IR', name: 'Iran', flag: '🇮🇷', region: 'Asia' },
  { code: 'IQ', name: 'Iraq', flag: '🇮🇶', region: 'Asia' },
  { code: 'SY', name: 'Syria', flag: '🇸🇾', region: 'Asia' },
  { code: 'YE', name: 'Yemen', flag: '🇾🇪', region: 'Asia' },
  { code: 'PS', name: 'Palestine', flag: '🇵🇸', region: 'Asia' },
  { code: 'CL', name: 'Chile', flag: '🇨🇱', region: 'South America' },
  { code: 'PE', name: 'Peru', flag: '🇵🇪', region: 'South America' },
  { code: 'CO', name: 'Colombia', flag: '🇨🇴', region: 'South America' },
  { code: 'VE', name: 'Venezuela', flag: '🇻🇪', region: 'South America' },
  { code: 'EC', name: 'Ecuador', flag: '🇪🇨', region: 'South America' },
  { code: 'BO', name: 'Bolivia', flag: '🇧🇴', region: 'South America' },
  { code: 'PY', name: 'Paraguay', flag: '🇵🇾', region: 'South America' },
  { code: 'UY', name: 'Uruguay', flag: '🇺🇾', region: 'South America' },
  { code: 'GY', name: 'Guyana', flag: '🇬🇾', region: 'South America' },
  { code: 'SR', name: 'Suriname', flag: '🇸🇷', region: 'South America' },
  { code: 'GF', name: 'French Guiana', flag: '🇬🇫', region: 'South America' },
  { code: 'FK', name: 'Falkland Islands', flag: '🇫🇰', region: 'South America' },
  { code: 'GT', name: 'Guatemala', flag: '🇬🇹', region: 'North America' },
  { code: 'BZ', name: 'Belize', flag: '🇧🇿', region: 'North America' },
  { code: 'SV', name: 'El Salvador', flag: '🇸🇻', region: 'North America' },
  { code: 'HN', name: 'Honduras', flag: '🇭🇳', region: 'North America' },
  { code: 'NI', name: 'Nicaragua', flag: '🇳🇮', region: 'North America' },
  { code: 'CR', name: 'Costa Rica', flag: '🇨🇷', region: 'North America' },
  { code: 'PA', name: 'Panama', flag: '🇵🇦', region: 'North America' },
  { code: 'CU', name: 'Cuba', flag: '🇨🇺', region: 'North America' },
  { code: 'JM', name: 'Jamaica', flag: '🇯🇲', region: 'North America' },
  { code: 'HT', name: 'Haiti', flag: '🇭🇹', region: 'North America' },
  {
    code: 'DO',
    name: 'Dominican Republic',
    flag: '🇩🇴',
    region: 'North America',
  },
  { code: 'PR', name: 'Puerto Rico', flag: '🇵🇷', region: 'North America' },
  {
    code: 'TT',
    name: 'Trinidad and Tobago',
    flag: '🇹🇹',
    region: 'North America',
  },
  { code: 'BB', name: 'Barbados', flag: '🇧🇧', region: 'North America' },
  { code: 'GD', name: 'Grenada', flag: '🇬🇩', region: 'North America' },
  { code: 'LC', name: 'Saint Lucia', flag: '🇱🇨', region: 'North America' },
  {
    code: 'VC',
    name: 'Saint Vincent and the Grenadines',
    flag: '🇻🇨',
    region: 'North America',
  },
  {
    code: 'AG',
    name: 'Antigua and Barbuda',
    flag: '🇦🇬',
    region: 'North America',
  },
  {
    code: 'KN',
    name: 'Saint Kitts and Nevis',
    flag: '🇰🇳',
    region: 'North America',
  },
  { code: 'DM', name: 'Dominica', flag: '🇩🇲', region: 'North America' },
  { code: 'BS', name: 'Bahamas', flag: '🇧🇸', region: 'North America' },
  {
    code: 'TC',
    name: 'Turks and Caicos Islands',
    flag: '🇹🇨',
    region: 'North America',
  },
  { code: 'BM', name: 'Bermuda', flag: '🇧🇲', region: 'North America' },
  { code: 'KY', name: 'Cayman Islands', flag: '🇰🇾', region: 'North America' },
  {
    code: 'VG',
    name: 'British Virgin Islands',
    flag: '🇻🇬',
    region: 'North America',
  },
  {
    code: 'VI',
    name: 'U.S. Virgin Islands',
    flag: '🇻🇮',
    region: 'North America',
  },
  { code: 'AW', name: 'Aruba', flag: '🇦🇼', region: 'North America' },
  { code: 'CW', name: 'Curaçao', flag: '🇨🇼', region: 'North America' },
  { code: 'SX', name: 'Sint Maarten', flag: '🇸🇽', region: 'North America' },
  { code: 'GP', name: 'Guadeloupe', flag: '🇬🇵', region: 'North America' },
  { code: 'MQ', name: 'Martinique', flag: '🇲🇶', region: 'North America' },
  { code: 'BL', name: 'Saint Barthélemy', flag: '🇧🇱', region: 'North America' },
  { code: 'MF', name: 'Saint Martin', flag: '🇲🇫', region: 'North America' },
  { code: 'AI', name: 'Anguilla', flag: '🇦🇮', region: 'North America' },
  { code: 'MS', name: 'Montserrat', flag: '🇲🇸', region: 'North America' },
  { code: 'GL', name: 'Greenland', flag: '🇬🇱', region: 'North America' },
  {
    code: 'PM',
    name: 'Saint Pierre and Miquelon',
    flag: '🇵🇲',
    region: 'North America',
  },
  { code: 'FO', name: 'Faroe Islands', flag: '🇫🇴', region: 'Europe' },
  { code: 'IS', name: 'Iceland', flag: '🇮🇸', region: 'Europe' },
  { code: 'AX', name: 'Åland Islands', flag: '🇦🇽', region: 'Europe' },
  { code: 'GI', name: 'Gibraltar', flag: '🇬🇮', region: 'Europe' },
  { code: 'AD', name: 'Andorra', flag: '🇦🇩', region: 'Europe' },
  { code: 'MC', name: 'Monaco', flag: '🇲🇨', region: 'Europe' },
  { code: 'LI', name: 'Liechtenstein', flag: '🇱🇮', region: 'Europe' },
  { code: 'SM', name: 'San Marino', flag: '🇸🇲', region: 'Europe' },
  { code: 'VA', name: 'Vatican City', flag: '🇻🇦', region: 'Europe' },
  { code: 'AL', name: 'Albania', flag: '🇦🇱', region: 'Europe' },
  { code: 'MK', name: 'North Macedonia', flag: '🇲🇰', region: 'Europe' },
  { code: 'ME', name: 'Montenegro', flag: '🇲🇪', region: 'Europe' },
  { code: 'RS', name: 'Serbia', flag: '🇷🇸', region: 'Europe' },
  { code: 'BA', name: 'Bosnia and Herzegovina', flag: '🇧🇦', region: 'Europe' },
  { code: 'XK', name: 'Kosovo', flag: '🇽🇰', region: 'Europe' },
  { code: 'KZ', name: 'Kazakhstan', flag: '🇰🇿', region: 'Asia' },
  { code: 'UZ', name: 'Uzbekistan', flag: '🇺🇿', region: 'Asia' },
  { code: 'KG', name: 'Kyrgyzstan', flag: '🇰🇬', region: 'Asia' },
  { code: 'TJ', name: 'Tajikistan', flag: '🇹🇯', region: 'Asia' },
  { code: 'TM', name: 'Turkmenistan', flag: '🇹🇲', region: 'Asia' },
  { code: 'MN', name: 'Mongolia', flag: '🇲🇳', region: 'Asia' },
  { code: 'VN', name: 'Vietnam', flag: '🇻🇳', region: 'Asia' },
  { code: 'TH', name: 'Thailand', flag: '🇹🇭', region: 'Asia' },
  { code: 'MY', name: 'Malaysia', flag: '🇲🇾', region: 'Asia' },
  { code: 'ID', name: 'Indonesia', flag: '🇮🇩', region: 'Asia' },
  { code: 'PH', name: 'Philippines', flag: '🇵🇭', region: 'Asia' },
  { code: 'MM', name: 'Myanmar', flag: '🇲🇲', region: 'Asia' },
  { code: 'LA', name: 'Laos', flag: '🇱🇦', region: 'Asia' },
  { code: 'KH', name: 'Cambodia', flag: '🇰🇭', region: 'Asia' },
  { code: 'BD', name: 'Bangladesh', flag: '🇧🇩', region: 'Asia' },
  { code: 'PK', name: 'Pakistan', flag: '🇵🇰', region: 'Asia' },
  { code: 'LK', name: 'Sri Lanka', flag: '🇱🇰', region: 'Asia' },
  { code: 'NP', name: 'Nepal', flag: '🇳🇵', region: 'Asia' },
  { code: 'BT', name: 'Bhutan', flag: '🇧🇹', region: 'Asia' },
  { code: 'MV', name: 'Maldives', flag: '🇲🇻', region: 'Asia' },
  { code: 'AF', name: 'Afghanistan', flag: '🇦🇫', region: 'Asia' },
  { code: 'IR', name: 'Iran', flag: '🇮🇷', region: 'Asia' },
  { code: 'IQ', name: 'Iraq', flag: '🇮🇶', region: 'Asia' },
  { code: 'SY', name: 'Syria', flag: '🇸🇾', region: 'Asia' },
  { code: 'YE', name: 'Yemen', flag: '🇾🇪', region: 'Asia' },
  { code: 'PS', name: 'Palestine', flag: '🇵🇸', region: 'Asia' },
  { code: 'CL', name: 'Chile', flag: '🇨🇱', region: 'South America' },
  { code: 'PE', name: 'Peru', flag: '🇵🇪', region: 'South America' },
  { code: 'CO', name: 'Colombia', flag: '🇨🇴', region: 'South America' },
  { code: 'VE', name: 'Venezuela', flag: '🇻🇪', region: 'South America' },
  { code: 'EC', name: 'Ecuador', flag: '🇪🇨', region: 'South America' },
  { code: 'BO', name: 'Bolivia', flag: '🇧🇴', region: 'South America' },
  { code: 'PY', name: 'Paraguay', flag: '🇵🇾', region: 'South America' },
  { code: 'UY', name: 'Uruguay', flag: '🇺🇾', region: 'South America' },
  { code: 'GY', name: 'Guyana', flag: '🇬🇾', region: 'South America' },
  { code: 'SR', name: 'Suriname', flag: '🇸🇷', region: 'South America' },
  { code: 'GF', name: 'French Guiana', flag: '🇬🇫', region: 'South America' },
  { code: 'FK', name: 'Falkland Islands', flag: '🇫🇰', region: 'South America' },
  { code: 'GT', name: 'Guatemala', flag: '🇬🇹', region: 'North America' },
  { code: 'BZ', name: 'Belize', flag: '🇧🇿', region: 'North America' },
  { code: 'SV', name: 'El Salvador', flag: '🇸🇻', region: 'North America' },
  { code: 'HN', name: 'Honduras', flag: '🇭🇳', region: 'North America' },
  { code: 'NI', name: 'Nicaragua', flag: '🇳🇮', region: 'North America' },
  { code: 'CR', name: 'Costa Rica', flag: '🇨🇷', region: 'North America' },
  { code: 'PA', name: 'Panama', flag: '🇵🇦', region: 'North America' },
  { code: 'CU', name: 'Cuba', flag: '🇨🇺', region: 'North America' },
  { code: 'JM', name: 'Jamaica', flag: '🇯🇲', region: 'North America' },
  { code: 'HT', name: 'Haiti', flag: '🇭🇹', region: 'North America' },
  {
    code: 'DO',
    name: 'Dominican Republic',
    flag: '🇩🇴',
    region: 'North America',
  },
  { code: 'PR', name: 'Puerto Rico', flag: '🇵🇷', region: 'North America' },
  {
    code: 'TT',
    name: 'Trinidad and Tobago',
    flag: '🇹🇹',
    region: 'North America',
  },
  { code: 'BB', name: 'Barbados', flag: '🇧🇧', region: 'North America' },
  { code: 'GD', name: 'Grenada', flag: '🇬🇩', region: 'North America' },
  { code: 'LC', name: 'Saint Lucia', flag: '🇱🇨', region: 'North America' },
  {
    code: 'VC',
    name: 'Saint Vincent and the Grenadines',
    flag: '🇻🇨',
    region: 'North America',
  },
  {
    code: 'AG',
    name: 'Antigua and Barbuda',
    flag: '🇦🇬',
    region: 'North America',
  },
  {
    code: 'KN',
    name: 'Saint Kitts and Nevis',
    flag: '🇰🇳',
    region: 'North America',
  },
  { code: 'DM', name: 'Dominica', flag: '🇩🇲', region: 'North America' },
  { code: 'BS', name: 'Bahamas', flag: '🇧🇸', region: 'North America' },
  {
    code: 'TC',
    name: 'Turks and Caicos Islands',
    flag: '🇹🇨',
    region: 'North America',
  },
  { code: 'BM', name: 'Bermuda', flag: '🇧🇲', region: 'North America' },
  { code: 'KY', name: 'Cayman Islands', flag: '🇰🇾', region: 'North America' },
  {
    code: 'VG',
    name: 'British Virgin Islands',
    flag: '🇻🇬',
    region: 'North America',
  },
  {
    code: 'VI',
    name: 'U.S. Virgin Islands',
    flag: '🇻🇮',
    region: 'North America',
  },
  { code: 'AW', name: 'Aruba', flag: '🇦🇼', region: 'North America' },
  { code: 'CW', name: 'Curaçao', flag: '🇨🇼', region: 'North America' },
  { code: 'SX', name: 'Sint Maarten', flag: '🇸🇽', region: 'North America' },
  { code: 'GP', name: 'Guadeloupe', flag: '🇬🇵', region: 'North America' },
  { code: 'MQ', name: 'Martinique', flag: '🇲🇶', region: 'North America' },
  { code: 'BL', name: 'Saint Barthélemy', flag: '🇧🇱', region: 'North America' },
  { code: 'MF', name: 'Saint Martin', flag: '🇲🇫', region: 'North America' },
  { code: 'AI', name: 'Anguilla', flag: '🇦🇮', region: 'North America' },
  { code: 'MS', name: 'Montserrat', flag: '🇲🇸', region: 'North America' },
  { code: 'GL', name: 'Greenland', flag: '🇬🇱', region: 'North America' },
  {
    code: 'PM',
    name: 'Saint Pierre and Miquelon',
    flag: '🇵🇲',
    region: 'North America',
  },
  { code: 'FO', name: 'Faroe Islands', flag: '🇫🇴', region: 'Europe' },
  { code: 'IS', name: 'Iceland', flag: '🇮🇸', region: 'Europe' },
  { code: 'AX', name: 'Åland Islands', flag: '🇦🇽', region: 'Europe' },
  { code: 'GI', name: 'Gibraltar', flag: '🇬🇮', region: 'Europe' },
  { code: 'AD', name: 'Andorra', flag: '🇦🇩', region: 'Europe' },
  { code: 'MC', name: 'Monaco', flag: '🇲🇨', region: 'Europe' },
  { code: 'LI', name: 'Liechtenstein', flag: '🇱🇮', region: 'Europe' },
  { code: 'SM', name: 'San Marino', flag: '🇸🇲', region: 'Europe' },
  { code: 'VA', name: 'Vatican City', flag: '🇻🇦', region: 'Europe' },
  { code: 'AL', name: 'Albania', flag: '🇦🇱', region: 'Europe' },
  { code: 'MK', name: 'North Macedonia', flag: '🇲🇰', region: 'Europe' },
  { code: 'ME', name: 'Montenegro', flag: '🇲🇪', region: 'Europe' },
  { code: 'RS', name: 'Serbia', flag: '🇷🇸', region: 'Europe' },
  { code: 'BA', name: 'Bosnia and Herzegovina', flag: '🇧🇦', region: 'Europe' },
  { code: 'XK', name: 'Kosovo', flag: '🇽🇰', region: 'Europe' },
];

const CountryDropdown: React.FC<CountryDropdownProps> = ({
  label,
  value,
  onSelect,
  placeholder,
  leftIconName,
  error,
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [searchText, setSearchText] = useState('');

  const selectedCountry = countries.find(country => country.code === value);

  const filteredCountries = countries.filter(
    country =>
      country.name.toLowerCase().includes(searchText.toLowerCase()) ||
      country.code.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleSelect = (country: Country) => {
    onSelect(country);
    setModalVisible(false);
    setSearchText('');
  };

  return (
    <View>
      <TouchableOpacity onPress={() => setModalVisible(true)}>
        <Input
          label={label}
          value={
            selectedCountry
              ? `${selectedCountry.flag} ${selectedCountry.name}`
              : ''
          }
          placeholder={placeholder}
          leftIcon={
            leftIconName ? (
              <Icon name={leftIconName} size={20} color="#6B7280" />
            ) : undefined
          }
          rightIcon={
            <Icon name="keyboard-arrow-down" size={20} color="#6B7280" />
          }
          editable={false}
          pointerEvents="none"
          errorMessage={error}
        />
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text h4 style={styles.modalTitle}>
              Select Country
            </Text>
            <Button
              icon={<Icon name="close" size={24} color="white" />}
              onPress={() => setModalVisible(false)}
              type="clear"
            />
          </View>

          <Input
            placeholder="Search countries..."
            value={searchText}
            onChangeText={setSearchText}
            leftIcon={<Icon name="search" size={20} color="#6B7280" />}
            containerStyle={styles.searchContainer}
          />

          <FlatList
            data={filteredCountries}
            keyExtractor={item => item.code}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.countryItem}
                onPress={() => handleSelect(item)}
              >
                <Text style={styles.countryFlag}>{item.flag}</Text>
                <View style={styles.countryInfo}>
                  <Text style={styles.countryName}>{item.name}</Text>
                  <Text style={styles.countryRegion}>{item.region}</Text>
                </View>
              </TouchableOpacity>
            )}
            style={styles.countryList}
          />
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  modalTitle: {
    flex: 1,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  countryList: {
    flex: 1,
  },
  countryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  countryFlag: {
    fontSize: 24,
    marginRight: 12,
  },
  countryInfo: {
    flex: 1,
  },
  countryName: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  countryRegion: {
    fontSize: 14,
    opacity: 0.6,
  },
});

export default CountryDropdown;
