import { ProfileUpdateData } from './profileService';

// Import NetInfo with fallback
let NetInfo: any = null;
try {
  NetInfo = require('@react-native-community/netinfo');
} catch (error) {
  console.warn('NetInfo not available, using fallback network detection');
}

export interface RealtimeUpdate {
  type: 'profile_update' | 'profile_sync' | 'connection_status';
  data: any;
  timestamp: Date;
  userId: string;
}

export interface ConnectionStatus {
  isOnline: boolean;
  lastSync: Date | null;
  pendingChanges: ProfileUpdateData[];
  syncInProgress: boolean;
}

class RealtimeService {
  private static instance: RealtimeService;
  private baseUrl = 'http://192.168.86.250:8000/api/v1';
  private syncInterval: NodeJS.Timeout | null = null;
  private listeners: Map<string, (update: RealtimeUpdate) => void> = new Map();
  private connectionStatus: ConnectionStatus = {
    isOnline: true,
    lastSync: null,
    pendingChanges: [],
    syncInProgress: false,
  };
  private unsubscribeNetInfo: (() => void) | null = null;

  private constructor() {
    this.setupNetworkMonitoring();
  }

  public static getInstance(): RealtimeService {
    if (!RealtimeService.instance) {
      RealtimeService.instance = new RealtimeService();
    }
    return RealtimeService.instance;
  }

  /**
   * Start real-time sync for a user
   */
  startSync(userId: string, token: string): void {
    if (this.syncInterval) {
      this.stopSync();
    }

    // Initial sync
    this.performSync(userId, token);

    // Set up periodic sync every 30 seconds
    this.syncInterval = setInterval(() => {
      this.performSync(userId, token);
    }, 30000); // 30 seconds
  }

  /**
   * Stop real-time sync
   */
  stopSync(): void {
    if (this.syncInterval) {
      clearInterval(this.syncInterval);
      this.syncInterval = null;
    }
  }

  /**
   * Perform a sync operation
   */
  private async performSync(userId: string, token: string): Promise<void> {
    if (
      this.connectionStatus.syncInProgress ||
      !this.connectionStatus.isOnline
    ) {
      return;
    }

    try {
      this.connectionStatus.syncInProgress = true;
      console.log('🔄 Starting profile sync...');

      const response = await fetch(`${this.baseUrl}/users/profile`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const profileData = await response.json();
        this.connectionStatus.lastSync = new Date();

        console.log('✅ Profile sync successful');

        // Notify listeners of profile sync
        this.notifyListeners(
          'profile_sync',
          {
            profile: profileData,
            timestamp: new Date(),
          },
          userId
        );

        // Process any pending changes
        await this.processPendingChanges(token);
      } else {
        console.warn('⚠️ Profile sync failed:', response.status);
        this.connectionStatus.isOnline = false;
        this.notifyListeners(
          'connection_status',
          {
            status: this.connectionStatus,
          },
          userId
        );
      }
    } catch (error) {
      console.error('❌ Profile sync error:', error);
      this.connectionStatus.isOnline = false;
      this.notifyListeners(
        'connection_status',
        {
          status: this.connectionStatus,
        },
        userId
      );
    } finally {
      this.connectionStatus.syncInProgress = false;
    }
  }

  /**
   * Queue a profile update for sync
   */
  queueProfileUpdate(update: ProfileUpdateData): void {
    this.connectionStatus.pendingChanges.push(update);
    this.notifyListeners(
      'profile_update',
      {
        pendingChanges: this.connectionStatus.pendingChanges,
      },
      'local'
    );
  }

  /**
   * Process pending changes when online
   */
  private async processPendingChanges(token: string): Promise<void> {
    if (this.connectionStatus.pendingChanges.length === 0) {
      return;
    }

    const changes = [...this.connectionStatus.pendingChanges];
    this.connectionStatus.pendingChanges = [];

    for (const change of changes) {
      try {
        const response = await fetch(`${this.baseUrl}/users/profile`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            first_name: change.firstName,
            last_name: change.lastName,
            birthdate: change.birthdate,
          }),
        });

        if (!response.ok) {
          // Re-queue failed changes
          this.connectionStatus.pendingChanges.push(change);
        }
      } catch (error) {
        console.error('Failed to sync change:', error);
        this.connectionStatus.pendingChanges.push(change);
      }
    }
  }

  /**
   * Setup network monitoring using React Native's NetInfo or fallback
   */
  private setupNetworkMonitoring(): void {
    if (NetInfo) {
      // Use NetInfo if available
      NetInfo.fetch().then((state: any) => {
        this.connectionStatus.isOnline = state.isConnected ?? true;
      });

      // Subscribe to network state changes
      this.unsubscribeNetInfo = NetInfo.addEventListener((state: any) => {
        const wasOnline = this.connectionStatus.isOnline;
        this.connectionStatus.isOnline = state.isConnected ?? true;

        if (wasOnline !== this.connectionStatus.isOnline) {
          this.notifyListeners(
            'connection_status',
            {
              status: this.connectionStatus,
            },
            'system'
          );
        }
      });
    } else {
      // Fallback: assume online and update based on API calls
      console.log('Using fallback network detection');
      this.connectionStatus.isOnline = true;
    }
  }

  /**
   * Add a listener for real-time updates
   */
  addListener(id: string, callback: (update: RealtimeUpdate) => void): void {
    this.listeners.set(id, callback);
  }

  /**
   * Remove a listener
   */
  removeListener(id: string): void {
    this.listeners.delete(id);
  }

  /**
   * Notify all listeners of an update
   */
  private notifyListeners(
    type: RealtimeUpdate['type'],
    data: any,
    userId: string
  ): void {
    const update: RealtimeUpdate = {
      type,
      data,
      timestamp: new Date(),
      userId,
    };

    this.listeners.forEach(callback => {
      try {
        callback(update);
      } catch (error) {
        console.error('Error in realtime listener:', error);
      }
    });
  }

  /**
   * Get current connection status
   */
  getConnectionStatus(): ConnectionStatus {
    return { ...this.connectionStatus };
  }

  /**
   * Force a sync now
   */
  async forceSync(userId: string, token: string): Promise<void> {
    await this.performSync(userId, token);
  }

  /**
   * Clear pending changes
   */
  clearPendingChanges(): void {
    this.connectionStatus.pendingChanges = [];
  }

  /**
   * Cleanup resources
   */
  destroy(): void {
    this.stopSync();
    if (this.unsubscribeNetInfo) {
      this.unsubscribeNetInfo();
      this.unsubscribeNetInfo = null;
    }
    this.listeners.clear();
  }
}

export default RealtimeService.getInstance();
