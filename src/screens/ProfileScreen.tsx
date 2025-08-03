import { useNavigation } from '@react-navigation/native';
import { Avatar, Button, Card, Icon, Text } from '@rneui/themed';
import React from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { useUserStore } from '../stores/userStore';

const ProfileScreen: React.FC = () => {
  const navigation = useNavigation();
  const { user, logout } = useUserStore();

  const handleNavigateToHelp = () => {
    navigation.navigate('Help' as never);
  };

  const handleNavigateToSettings = () => {
    navigation.navigate('Settings' as never);
  };

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          try {
            await logout();
            navigation.navigate('Welcome' as never);
          } catch (error) {
            Alert.alert('Error', 'Failed to logout. Please try again.');
          }
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Avatar
          size={80}
          rounded
          title={`${user?.firstName?.[0] || 'U'}${user?.lastName?.[0] || 'S'}`}
          containerStyle={styles.avatar}
        />
        <Text h3 style={styles.name}>
          {user ? `${user.firstName} ${user.lastName}` : 'User'}
        </Text>
        <Text style={styles.email}>{user?.email || 'user@example.com'}</Text>
      </View>

      <View style={styles.content}>
        <Card containerStyle={styles.card}>
          <Card.Title>Profile Information</Card.Title>
          <Text style={styles.infoText}>
            This is a placeholder profile screen.
          </Text>
          <Text style={styles.infoText}>
            User profile management will be implemented in future phases.
          </Text>
        </Card>

        {/* Quick Actions */}
        <Card containerStyle={styles.card}>
          <Card.Title>Quick Actions</Card.Title>
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleNavigateToSettings}
            >
              <Icon name="settings" size={24} color="#3B82F6" />
              <Text style={styles.actionButtonText}>Settings</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleNavigateToHelp}
            >
              <Icon name="help" size={24} color="#10B981" />
              <Text style={styles.actionButtonText}>Help & FAQ</Text>
            </TouchableOpacity>
          </View>
        </Card>

        {/* Logout Button */}
        <Card containerStyle={styles.card}>
          <Card.Title>Account</Card.Title>
          <Button
            title="Logout"
            onPress={handleLogout}
            type="outline"
            buttonStyle={styles.logoutButton}
            titleStyle={styles.logoutButtonText}
          />
        </Card>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  avatar: {
    backgroundColor: '#2563EB',
    marginBottom: 16,
  },
  name: {
    marginBottom: 8,
  },
  email: {
    opacity: 0.7,
    fontSize: 16,
  },
  content: {
    padding: 20,
  },
  card: {
    borderRadius: 12,
    marginHorizontal: 0,
  },
  infoText: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 8,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  actionButton: {
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    minWidth: 100,
  },
  actionButtonText: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  logoutButton: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EF4444',
    paddingVertical: 12,
  },
  logoutButtonText: {
    color: '#EF4444',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ProfileScreen;
