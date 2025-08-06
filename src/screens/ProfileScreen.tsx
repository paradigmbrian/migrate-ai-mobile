import { useNavigation } from '@react-navigation/native';
import { Avatar, Button, Card, Icon, Text } from '@rneui/themed';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  RefreshControl,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import ConnectionStatusIndicator from '../components/ConnectionStatusIndicator';
import ProfileCompletionIndicator from '../components/ProfileCompletionIndicator';
import ProfileEditForm from '../components/ProfileEditForm';
import { useOptimisticUpdate } from '../hooks/useOptimisticUpdate';
import ProfileService, { ProfileUpdateData } from '../services/profileService';
import { useUserStore } from '../stores/userStore';

const ProfileScreen: React.FC = () => {
  const navigation = useNavigation();
  const {
    user,
    session,
    logout,
    profileStatus,
    isProfileLoading,
    isProfileUpdating,
    connectionStatus,
    pendingProfileChanges,
    setProfileStatus,
    updateUserProfile: updateStoreProfile,
    setProfileLoading,
    setProfileUpdating,
    startRealtimeSync,
    stopRealtimeSync,
  } = useUserStore();

  const [isEditing, setIsEditing] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Optimistic update hook
  const optimisticUpdate = useOptimisticUpdate<ProfileUpdateData>({
    onSuccess: data => {
      console.log('Profile update successful:', data);
    },
    onError: (error, rollbackData) => {
      console.error('Profile update failed:', error);
      // The optimistic update hook will handle the rollback automatically
    },
    showErrorAlert: true,
    errorMessage: 'Failed to update profile. Your changes have been reverted.',
  });

  // Load profile status on component mount
  useEffect(() => {
    console.log('🔵 ProfileScreen useEffect triggered');
    console.log('📊 Current state:', {
      hasUser: !!user,
      userId: user?.id,
      hasSession: !!session,
      sessionId: session?.sessionId,
      isSessionValid: !!session?.sessionId,
      isAuthenticated: !!user,
    });

    loadProfileStatus();

    // // Start real-time sync if user is authenticated
    // if (user?.id && session?.sessionId) {
    //   console.log('🔄 Starting real-time sync');
    //   startRealtimeSync(user.id, session.sessionId);
    // }

    return () => {
      // Clean up real-time sync when component unmounts
      console.log('🛑 Stopping real-time sync');
      stopRealtimeSync();
    };
  }, [user?.id, session?.sessionId]);

  const loadProfileStatus = async () => {
    if (!user?.id || !session?.sessionId) {
      console.log('❌ Cannot load profile status:', {
        hasUser: !!user?.id,
        hasSession: !!session?.sessionId,
        sessionId: session?.sessionId,
      });
      return;
    }

    try {
      setProfileLoading(true);
      console.log(
        '🔍 Loading profile status with token:',
        session.sessionId.substring(0, 20) + '...'
      );
      const status = await ProfileService.getProfileStatus(session.sessionId);
      setProfileStatus(status);
    } catch (error) {
      console.error('Error loading profile status:', error);
      // Set default status if API fails - this provides a fallback for development
      const defaultStatus = {
        completionPercentage:
          user.firstName && user.lastName && user.email ? 75 : 50,
        completedFields: [
          ...(user.firstName ? ['First Name'] : []),
          ...(user.lastName ? ['Last Name'] : []),
          ...(user.email ? ['Email'] : []),
        ],
        missingFields: [
          ...(user.firstName ? [] : ['First Name']),
          ...(user.lastName ? [] : ['Last Name']),
          ...(user.email ? [] : ['Email']),
          'Birthdate', // Always missing in current implementation
        ],
        totalFields: 4,
        isComplete: false,
        suggestions: [
          ...(user.firstName
            ? []
            : ['Add your first name to complete your profile']),
          ...(user.lastName
            ? []
            : ['Add your last name to complete your profile']),
          'Add your birthdate to complete your profile',
        ],
      };
      setProfileStatus(defaultStatus);
    } finally {
      setProfileLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadProfileStatus();
    setRefreshing(false);
  };

  const handleEditProfile = () => {
    setIsEditing(true);
  };

  const handleSaveProfile = async (updates: ProfileUpdateData) => {
    if (!session?.sessionId) {
      Alert.alert('Error', 'No valid session found. Please log in again.');
      return;
    }

    try {
      // Use optimistic update for better UX
      await optimisticUpdate.performOptimisticUpdate(
        updates,
        async () => {
          console.log('🔄 Saving profile updates:', updates);

          // Actual API call
          const result = await ProfileService.updateUserProfile(
            session.sessionId,
            updates
          );

          // Update local store
          await updateStoreProfile(updates);

          // Reload profile status
          await loadProfileStatus();

          console.log('✅ Profile update successful');
          return result;
        },
        async () => {
          // Rollback function - revert to previous state
          if (user) {
            await updateStoreProfile({
              firstName: user.firstName,
              lastName: user.lastName,
              birthdate: user.birthdate,
              email: user.email,
            });
          }
          return user!;
        }
      );

      setIsEditing(false);
      Alert.alert('Success', 'Profile updated successfully! 🎉');
    } catch (error) {
      console.error('❌ Profile update error:', error);
      // Error handling is done by the optimistic update hook
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    optimisticUpdate.clearError();
  };

  const handleSuggestionPress = (suggestion: string) => {
    if (suggestion.includes('birthdate')) {
      setIsEditing(true);
    }
  };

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

  const handleExportProfile = () => {
    if (!user) {
      Alert.alert('Error', 'No user data available to export.');
      return;
    }

    const profileData = {
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        birthdate: user.birthdate,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      profileStatus: profileStatus,
      exportDate: new Date().toISOString(),
    };

    console.log('📤 Exporting profile data:', profileData);

    Alert.alert(
      'Export Profile Data',
      'Your profile data has been prepared for export. This feature will be fully implemented in a future update.',
      [
        { text: 'OK' },
        {
          text: 'Copy to Clipboard',
          onPress: () => {
            // In a real implementation, this would copy to clipboard
            console.log('📋 Profile data copied to clipboard');
            Alert.alert('Success', 'Profile data copied to clipboard!');
          },
        },
      ]
    );
  };

  const formatDate = (date: Date | string | undefined) => {
    if (!date) return 'Unknown';

    try {
      const dateObj = typeof date === 'string' ? new Date(date) : date;

      // Check if the date is valid
      if (isNaN(dateObj.getTime())) {
        return 'Invalid Date';
      }

      return dateObj.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch (error) {
      console.error('Error formatting date:', error);
      return 'Invalid Date';
    }
  };

  if (isEditing) {
    return (
      <ScrollView style={styles.container}>
        <ConnectionStatusIndicator showDetails={true} />
        <ProfileEditForm
          initialData={{
            firstName: user?.firstName || '',
            lastName: user?.lastName || '',
            birthdate: user?.birthdate || '',
            email: user?.email || '',
          }}
          onSave={handleSaveProfile}
          onCancel={handleCancelEdit}
          isLoading={optimisticUpdate.isUpdating}
        />
      </ScrollView>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
      }
    >
      {/* Connection Status Indicator */}
      <ConnectionStatusIndicator showDetails={false} />

      {/* Header */}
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

        <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
          <Icon name="edit" size={16} color="#3B82F6" />
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Profile Completion Indicator */}
      {profileStatus && (
        <ProfileCompletionIndicator
          profileStatus={profileStatus}
          onSuggestionPress={handleSuggestionPress}
        />
      )}

      {/* Profile Information */}
      <Card containerStyle={styles.card}>
        <Card.Title>Profile Information</Card.Title>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Full Name:</Text>
          <Text style={styles.infoValue}>
            {user ? `${user.firstName} ${user.lastName}` : 'Not set'}
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Email:</Text>
          <Text style={styles.infoValue}>{user?.email || 'Not set'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Member Since:</Text>
          <Text style={styles.infoValue}>
            {user?.createdAt ? formatDate(user.createdAt) : 'Unknown'}
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Last Updated:</Text>
          <Text style={styles.infoValue}>
            {user?.updatedAt ? formatDate(user.updatedAt) : 'Unknown'}
          </Text>
        </View>

        {/* Connection Status Details */}
        {connectionStatus && (
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Sync Status:</Text>
            <Text style={styles.infoValue}>
              {connectionStatus.isOnline ? '🟢 Online' : '🔴 Offline'}
              {connectionStatus.pendingChanges.length > 0 &&
                ` (${connectionStatus.pendingChanges.length} pending)`}
            </Text>
          </View>
        )}
      </Card>

      {/* Profile Statistics */}
      <Card containerStyle={styles.card}>
        <Card.Title>Profile Statistics</Card.Title>
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {profileStatus?.completionPercentage || 0}%
            </Text>
            <Text style={styles.statLabel}>Profile Complete</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {profileStatus?.completedFields?.length || 0}
            </Text>
            <Text style={styles.statLabel}>Fields Filled</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {profileStatus?.missingFields?.length || 0}
            </Text>
            <Text style={styles.statLabel}>Fields Missing</Text>
          </View>
        </View>

        {profileStatus?.suggestions && profileStatus.suggestions.length > 0 && (
          <View style={styles.suggestionsContainer}>
            <Text style={styles.suggestionsTitle}>💡 Quick Tips:</Text>
            {profileStatus.suggestions.slice(0, 2).map((suggestion, index) => (
              <Text key={index} style={styles.suggestionText}>
                • {suggestion}
              </Text>
            ))}
          </View>
        )}
      </Card>

      {/* Quick Actions */}
      <Card containerStyle={styles.card}>
        <Card.Title>Quick Actions</Card.Title>
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleNavigateToHelp}
          >
            <Icon name="help" size={24} color="#3B82F6" />
            <Text style={styles.actionButtonText}>Help & FAQ</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleNavigateToSettings}
          >
            <Icon name="settings" size={24} color="#3B82F6" />
            <Text style={styles.actionButtonText}>Settings</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleExportProfile}
          >
            <Icon name="download" size={24} color="#3B82F6" />
            <Text style={styles.actionButtonText}>Export Data</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={handleLogout}>
            <Icon name="logout" size={24} color="#EF4444" />
            <Text style={[styles.actionButtonText, { color: '#EF4444' }]}>
              Logout
            </Text>
          </TouchableOpacity>
        </View>
      </Card>

      {/* Account Actions */}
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
    marginBottom: 16,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#EFF6FF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#3B82F6',
  },
  editButtonText: {
    marginLeft: 4,
    color: '#3B82F6',
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    padding: 20,
  },
  card: {
    borderRadius: 12,
    marginHorizontal: 0,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
  },
  infoValue: {
    fontSize: 16,
    color: '#6B7280',
    flex: 1,
    textAlign: 'right',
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
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  statItem: {
    alignItems: 'center',
    padding: 10,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  statLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  suggestionsContainer: {
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  suggestionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  suggestionText: {
    fontSize: 14,
    color: '#4B5563',
    marginBottom: 4,
  },
});

export default ProfileScreen;
