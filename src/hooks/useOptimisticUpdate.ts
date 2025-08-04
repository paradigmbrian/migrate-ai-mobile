import { useCallback, useRef, useState } from 'react';
import { Alert } from 'react-native';

export interface OptimisticUpdateOptions<T> {
  onSuccess?: (data: T) => void;
  onError?: (error: Error, rollbackData: T) => void;
  onRollback?: (rollbackData: T) => void;
  showErrorAlert?: boolean;
  errorMessage?: string;
}

export interface OptimisticUpdateState<T> {
  isUpdating: boolean;
  hasError: boolean;
  error: Error | null;
  pendingChanges: T[];
}

export function useOptimisticUpdate<T>(
  options: OptimisticUpdateOptions<T> = {}
) {
  const [state, setState] = useState<OptimisticUpdateState<T>>({
    isUpdating: false,
    hasError: false,
    error: null,
    pendingChanges: [],
  });

  const rollbackDataRef = useRef<T | null>(null);
  const updatePromiseRef = useRef<Promise<any> | null>(null);

  const performOptimisticUpdate = useCallback(
    async (
      optimisticData: T,
      updateFunction: () => Promise<T>,
      rollbackFunction?: () => Promise<T>
    ) => {
      // Store rollback data
      rollbackDataRef.current = optimisticData;

      // Update state optimistically
      setState(prev => ({
        ...prev,
        isUpdating: true,
        hasError: false,
        error: null,
        pendingChanges: [...prev.pendingChanges, optimisticData],
      }));

      try {
        // Perform the actual update
        const result = await updateFunction();

        // Update was successful
        setState(prev => ({
          ...prev,
          isUpdating: false,
          hasError: false,
          error: null,
          pendingChanges: prev.pendingChanges.filter(
            change => change !== optimisticData
          ),
        }));

        // Call success callback
        options.onSuccess?.(result);

        return result;
      } catch (error) {
        const errorObj =
          error instanceof Error ? error : new Error('Update failed');

        // Update failed - rollback
        setState(prev => ({
          ...prev,
          isUpdating: false,
          hasError: true,
          error: errorObj,
          pendingChanges: prev.pendingChanges.filter(
            change => change !== optimisticData
          ),
        }));

        // Attempt rollback if rollback function provided
        if (rollbackFunction) {
          try {
            const rollbackResult = await rollbackFunction();
            rollbackDataRef.current = rollbackResult;
            options.onRollback?.(rollbackResult);
          } catch (rollbackError) {
            console.error('Rollback failed:', rollbackError);
          }
        }

        // Call error callback
        options.onError?.(errorObj, rollbackDataRef.current!);

        // Show error alert if enabled
        if (options.showErrorAlert) {
          Alert.alert(
            'Update Failed',
            options.errorMessage ||
              'Failed to update. Your changes have been reverted.',
            [{ text: 'OK' }]
          );
        }

        throw errorObj;
      }
    },
    [options]
  );

  const clearError = useCallback(() => {
    setState(prev => ({
      ...prev,
      hasError: false,
      error: null,
    }));
  }, []);

  const clearPendingChanges = useCallback(() => {
    setState(prev => ({
      ...prev,
      pendingChanges: [],
    }));
  }, []);

  const retryLastUpdate = useCallback(
    async (updateFunction: () => Promise<T>) => {
      if (state.error && rollbackDataRef.current) {
        await performOptimisticUpdate(rollbackDataRef.current, updateFunction);
      }
    },
    [state.error, performOptimisticUpdate]
  );

  return {
    ...state,
    performOptimisticUpdate,
    clearError,
    clearPendingChanges,
    retryLastUpdate,
    rollbackData: rollbackDataRef.current,
  };
}
