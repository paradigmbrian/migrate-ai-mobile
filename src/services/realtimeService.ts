import env from '../config/env';

// Import NetInfo with fallback
let NetInfo: any = null;
try {
  NetInfo = require('@react-native-community/netinfo');
} catch (error) {
  console.warn('NetInfo not available, using fallback network detection');
}

export interface RealtimeUpdate {
  type: 'connection_status';
  data: any;
  timestamp: Date;
  userId: string;
}

export interface ConnectionStatus {
  isOnline: boolean;
  lastSync: Date | null;
  syncInProgress: boolean;
}

class RealtimeService {
  private static instance: RealtimeService;
  private baseUrl = env.API_BASE_URL;
  private syncInterval: NodeJS.Timeout | null = null;
  private listeners: Map<string, (update: RealtimeUpdate) => void> = new Map();
  private connectionStatus: ConnectionStatus = {
    isOnline: true,
    lastSync: null,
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

    // Validate token before starting sync
    if (!token || token.length < 10) {
      console.warn('⚠️ Invalid token provided for realtime sync, skipping...');
      return;
    }

    console.log('🔄 Starting realtime sync for user:', userId);

    // For now, just monitor connectivity
    // Future: Add checklist sync here when needed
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
   * Force a sync operation (placeholder for future use)
   */
  async forceSync(userId: string, token: string): Promise<void> {
    console.log('🔄 Force sync requested for user:', userId);
    // Future: Implement checklist sync here
  }

  /**
   * Clear any pending changes (placeholder for future use)
   */
  clearPendingChanges(): void {
    console.log('🧹 Clearing pending changes');
    // Future: Clear pending checklist changes
  }

  /**
   * Clean up resources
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
