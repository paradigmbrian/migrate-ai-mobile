import { Icon, Text } from '@rneui/themed';
import React, { useEffect, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { theme } from '../constants/theme';
import realtimeService, { ConnectionStatus } from '../services/realtimeService';

interface ConnectionStatusIndicatorProps {
  showDetails?: boolean;
  onStatusChange?: (status: ConnectionStatus) => void;
}

const ConnectionStatusIndicator: React.FC<ConnectionStatusIndicatorProps> = ({
  showDetails = false,
  onStatusChange,
}) => {
  const [status, setStatus] = useState<ConnectionStatus>(
    realtimeService.getConnectionStatus()
  );
  const [isVisible, setIsVisible] = useState(false);
  const fadeAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    const handleStatusUpdate = (update: any) => {
      if (update.type === 'connection_status') {
        const newStatus = update.data.status;
        setStatus(newStatus);
        onStatusChange?.(newStatus);

        // Show indicator when there are pending changes or connection issues
        const shouldShow =
          newStatus.pendingChanges.length > 0 || !newStatus.isOnline;
        setIsVisible(shouldShow);

        if (shouldShow) {
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }).start();
        } else {
          Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }).start();
        }
      }
    };

    // Listen for real-time updates
    realtimeService.addListener('connection-status', handleStatusUpdate);

    // Initial status check
    const initialStatus = realtimeService.getConnectionStatus();
    setStatus(initialStatus);
    onStatusChange?.(initialStatus);

    return () => {
      realtimeService.removeListener('connection-status');
    };
  }, [fadeAnim, onStatusChange]);

  const getStatusColor = () => {
    if (!status.isOnline) return theme.colors.error;
    if (status.pendingChanges.length > 0) return theme.colors.warning;
    return theme.colors.success;
  };

  const getStatusIcon = () => {
    if (!status.isOnline) return 'wifi-off';
    if (status.syncInProgress) return 'sync';
    if (status.pendingChanges.length > 0) return 'cloud-upload';
    return 'wifi';
  };

  const getStatusText = () => {
    if (!status.isOnline) return 'Offline';
    if (status.syncInProgress) return 'Syncing...';
    if (status.pendingChanges.length > 0)
      return `${status.pendingChanges.length} pending`;
    return 'Online';
  };

  const getStatusDescription = () => {
    if (!status.isOnline) return 'Check your connection';
    if (status.pendingChanges.length > 0)
      return 'Changes will sync when online';
    if (status.lastSync) {
      const timeAgo = Math.floor(
        (Date.now() - status.lastSync.getTime()) / 1000
      );
      if (timeAgo < 60) return 'Just synced';
      if (timeAgo < 3600) return `Synced ${Math.floor(timeAgo / 60)}m ago`;
      return `Synced ${Math.floor(timeAgo / 3600)}h ago`;
    }
    return 'Ready to sync';
  };

  if (!isVisible && !showDetails) {
    return null;
  }

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <View style={[styles.indicator, { backgroundColor: getStatusColor() }]}>
        <Icon
          name={getStatusIcon()}
          size={16}
          color="white"
          style={status.syncInProgress ? styles.rotating : undefined}
        />
      </View>

      {showDetails && (
        <View style={styles.details}>
          <Text style={styles.statusText}>{getStatusText()}</Text>
          <Text style={styles.descriptionText}>{getStatusDescription()}</Text>

          {status.pendingChanges.length > 0 && (
            <View style={styles.pendingContainer}>
              <Text style={styles.pendingText}>
                {status.pendingChanges.length} change
                {status.pendingChanges.length !== 1 ? 's' : ''} pending
              </Text>
            </View>
          )}
        </View>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: theme.colors.background,
    borderRadius: 8,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  indicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  details: {
    flex: 1,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.black,
    marginBottom: 2,
  },
  descriptionText: {
    fontSize: 12,
    color: theme.colors.gray600,
  },
  pendingContainer: {
    marginTop: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: theme.colors.warning + '20',
    borderRadius: 4,
  },
  pendingText: {
    fontSize: 11,
    color: theme.colors.warning,
    fontWeight: '500',
  },
  rotating: {
    transform: [{ rotate: '360deg' }],
  },
});

export default ConnectionStatusIndicator;
