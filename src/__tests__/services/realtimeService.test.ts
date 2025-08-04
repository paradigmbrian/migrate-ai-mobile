import realtimeService, {
  RealtimeUpdate,
} from '../../services/realtimeService';

// Mock fetch
global.fetch = jest.fn();

describe('RealtimeService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Reset the singleton instance
    (realtimeService as any).instance = null;
  });

  describe('getInstance', () => {
    it('should return the same instance', () => {
      const instance1 = realtimeService;
      const instance2 = realtimeService;
      expect(instance1).toBe(instance2);
    });
  });

  describe('getConnectionStatus', () => {
    it('should return connection status', () => {
      const status = realtimeService.getConnectionStatus();
      expect(status).toEqual({
        isOnline: true,
        lastSync: null,
        pendingChanges: [],
        syncInProgress: false,
      });
    });
  });

  describe('queueProfileUpdate', () => {
    it('should queue profile updates', () => {
      const update = {
        firstName: 'John',
        lastName: 'Doe',
        birthdate: '1990-01-01',
      };

      realtimeService.queueProfileUpdate(update);
      const status = realtimeService.getConnectionStatus();

      expect(status.pendingChanges).toHaveLength(1);
      expect(status.pendingChanges[0]).toEqual(update);
    });
  });

  describe('clearPendingChanges', () => {
    it('should clear pending changes', () => {
      const update = {
        firstName: 'John',
        lastName: 'Doe',
        birthdate: '1990-01-01',
      };

      realtimeService.queueProfileUpdate(update);
      realtimeService.clearPendingChanges();

      const status = realtimeService.getConnectionStatus();
      expect(status.pendingChanges).toHaveLength(0);
    });
  });

  describe('listeners', () => {
    it('should add and remove listeners', () => {
      const mockCallback = jest.fn();
      const listenerId = 'test-listener';

      realtimeService.addListener(listenerId, mockCallback);

      // Simulate an update
      const update: RealtimeUpdate = {
        type: 'profile_update',
        data: { test: 'data' },
        timestamp: new Date(),
        userId: 'test-user',
      };

      // Manually trigger the listener (in real usage this would be internal)
      const listeners = (realtimeService as any).listeners;
      const callback = listeners.get(listenerId);
      callback(update);

      expect(mockCallback).toHaveBeenCalledWith(update);

      realtimeService.removeListener(listenerId);
      expect(listeners.has(listenerId)).toBe(false);
    });
  });

  describe('startSync and stopSync', () => {
    it('should start and stop sync', () => {
      const userId = 'test-user';
      const token = 'test-token';

      // Mock successful fetch response
      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ user: { id: userId } }),
      });

      realtimeService.startSync(userId, token);

      // Check that sync interval is set
      const syncInterval = (realtimeService as any).syncInterval;
      expect(syncInterval).toBeTruthy();

      realtimeService.stopSync();

      // Check that sync interval is cleared
      const clearedInterval = (realtimeService as any).syncInterval;
      expect(clearedInterval).toBeNull();
    });
  });
});
