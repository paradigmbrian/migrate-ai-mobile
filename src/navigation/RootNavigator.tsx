import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Icon } from '@rneui/themed';
import { RootStackParamList, MainTabParamList } from './types';

import ProtectedRoute from '../components/ProtectedRoute';

// Screens
import WelcomeScreen from '../screens/WelcomeScreen';
import AccountCreationScreen from '../screens/AccountCreationScreen';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import ChecklistsScreen from '../screens/ChecklistsScreen';
import ProgressScreen from '../screens/ProgressScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ChecklistDetailScreen from '../screens/ChecklistDetailScreen';
import SettingsScreen from '../screens/SettingsScreen';
import HelpScreen from '../screens/HelpScreen';

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

// Main Tab Navigator
const MainTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName: string;

          switch (route.name) {
            case 'Home':
              iconName = 'home';
              break;
            case 'Checklists':
              iconName = 'checklist';
              break;
            case 'Progress':
              iconName = 'trending-up';
              break;
            case 'Profile':
              iconName = 'person';
              break;
            default:
              iconName = 'help';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#6B7280',
        headerShown: false,
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Home' }}
      />
      <Tab.Screen
        name="Checklists"
        component={ChecklistsScreen}
        options={{ title: 'Checklists' }}
      />
      <Tab.Screen
        name="Progress"
        component={ProgressScreen}
        options={{ title: 'Progress' }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
};

// Protected Route Wrapper Components
const ProtectedMainTabNavigator: React.FC = () => (
  <ProtectedRoute>
    <MainTabNavigator />
  </ProtectedRoute>
);

const ProtectedChecklistDetailScreen: React.FC = () => (
  <ProtectedRoute>
    <ChecklistDetailScreen />
  </ProtectedRoute>
);

const ProtectedProfileScreen: React.FC = () => (
  <ProtectedRoute>
    <ProfileScreen />
  </ProtectedRoute>
);

const ProtectedSettingsScreen: React.FC = () => (
  <ProtectedRoute>
    <SettingsScreen />
  </ProtectedRoute>
);

const ProtectedHelpScreen: React.FC = () => (
  <ProtectedRoute>
    <HelpScreen />
  </ProtectedRoute>
);

// Root Stack Navigator
const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen
          name="Welcome"
          component={WelcomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="AccountCreation"
          component={AccountCreationScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Main"
          component={ProtectedMainTabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Checklist"
          component={ProtectedChecklistDetailScreen}
          options={{
            headerShown: true,
            title: 'Checklist Details',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="Profile"
          component={ProtectedProfileScreen}
          options={{
            headerShown: true,
            title: 'Profile',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="Settings"
          component={ProtectedSettingsScreen}
          options={{
            headerShown: true,
            title: 'Settings',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="Help"
          component={ProtectedHelpScreen}
          options={{
            headerShown: true,
            title: 'Help & FAQ',
            headerBackTitle: 'Back',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
