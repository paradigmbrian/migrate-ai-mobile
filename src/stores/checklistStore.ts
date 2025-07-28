import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Checklist, ChecklistItem, ProgressStats } from '../types';

interface ChecklistState {
  // Data
  checklists: Checklist[];
  currentChecklist: Checklist | null;

  // Loading states
  isLoading: boolean;
  isCreating: boolean;
  isUpdating: boolean;

  // Computed values
  progressStats: ProgressStats;

  // Actions
  setChecklists: (checklists: Checklist[]) => void;
  addChecklist: (checklist: Checklist) => void;
  updateChecklist: (id: string, updates: Partial<Checklist>) => void;
  deleteChecklist: (id: string) => void;
  setCurrentChecklist: (checklist: Checklist | null) => void;

  // Item actions
  toggleItem: (checklistId: string, itemId: string) => void;
  updateItem: (
    checklistId: string,
    itemId: string,
    updates: Partial<ChecklistItem>
  ) => void;
  addItem: (checklistId: string, item: ChecklistItem) => void;
  removeItem: (checklistId: string, itemId: string) => void;

  // Loading actions
  setLoading: (loading: boolean) => void;
  setCreating: (creating: boolean) => void;
  setUpdating: (updating: boolean) => void;

  // Progress calculation
  calculateProgress: (checklistId: string) => void;
  calculateOverallProgress: () => void;
}

export const useChecklistStore = create<ChecklistState>()(
  persist(
    (set, get) => ({
      // Initial state
      checklists: [],
      currentChecklist: null,
      isLoading: false,
      isCreating: false,
      isUpdating: false,
      progressStats: {
        totalChecklists: 0,
        completedItems: 0,
        totalItems: 0,
        overallProgress: 0,
        estimatedCompletionTime: 0,
        efficiency: 0,
      },

      // Actions
      setChecklists: (checklists: Checklist[]) => {
        set({ checklists });
        get().calculateOverallProgress();
      },

      addChecklist: (checklist: Checklist) => {
        const { checklists } = get();
        const updatedChecklists = [...checklists, checklist];
        set({ checklists: updatedChecklists });
        get().calculateOverallProgress();
      },

      updateChecklist: (id: string, updates: Partial<Checklist>) => {
        const { checklists } = get();
        const updatedChecklists = checklists.map(checklist =>
          checklist.id === id
            ? { ...checklist, ...updates, updatedAt: new Date() }
            : checklist
        );
        set({ checklists: updatedChecklists });
        get().calculateOverallProgress();
      },

      deleteChecklist: (id: string) => {
        const { checklists } = get();
        const updatedChecklists = checklists.filter(
          checklist => checklist.id !== id
        );
        set({ checklists: updatedChecklists });
        get().calculateOverallProgress();
      },

      setCurrentChecklist: (checklist: Checklist | null) => {
        set({ currentChecklist: checklist });
      },

      // Item actions
      toggleItem: (checklistId: string, itemId: string) => {
        const { checklists } = get();
        const updatedChecklists = checklists.map(checklist => {
          if (checklist.id === checklistId) {
            const updatedItems = checklist.items.map(item => {
              if (item.id === itemId) {
                return {
                  ...item,
                  isCompleted: !item.isCompleted,
                  completedAt: !item.isCompleted ? new Date() : undefined,
                };
              }
              return item;
            });

            const completedItems = updatedItems.filter(
              item => item.isCompleted
            ).length;
            const progress = (completedItems / updatedItems.length) * 100;

            return {
              ...checklist,
              items: updatedItems,
              completedItems,
              progress: Math.round(progress),
              updatedAt: new Date(),
            };
          }
          return checklist;
        });

        set({ checklists: updatedChecklists });
        get().calculateOverallProgress();
      },

      updateItem: (
        checklistId: string,
        itemId: string,
        updates: Partial<ChecklistItem>
      ) => {
        const { checklists } = get();
        const updatedChecklists = checklists.map(checklist => {
          if (checklist.id === checklistId) {
            const updatedItems = checklist.items.map(item =>
              item.id === itemId ? { ...item, ...updates } : item
            );
            return { ...checklist, items: updatedItems, updatedAt: new Date() };
          }
          return checklist;
        });
        set({ checklists: updatedChecklists });
      },

      addItem: (checklistId: string, item: ChecklistItem) => {
        const { checklists } = get();
        const updatedChecklists = checklists.map(checklist => {
          if (checklist.id === checklistId) {
            return {
              ...checklist,
              items: [...checklist.items, item],
              totalItems: checklist.items.length + 1,
              updatedAt: new Date(),
            };
          }
          return checklist;
        });
        set({ checklists: updatedChecklists });
        get().calculateOverallProgress();
      },

      removeItem: (checklistId: string, itemId: string) => {
        const { checklists } = get();
        const updatedChecklists = checklists.map(checklist => {
          if (checklist.id === checklistId) {
            const updatedItems = checklist.items.filter(
              item => item.id !== itemId
            );
            const completedItems = updatedItems.filter(
              item => item.isCompleted
            ).length;
            const progress =
              updatedItems.length > 0
                ? (completedItems / updatedItems.length) * 100
                : 0;

            return {
              ...checklist,
              items: updatedItems,
              totalItems: updatedItems.length,
              completedItems,
              progress: Math.round(progress),
              updatedAt: new Date(),
            };
          }
          return checklist;
        });
        set({ checklists: updatedChecklists });
        get().calculateOverallProgress();
      },

      // Loading actions
      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },

      setCreating: (creating: boolean) => {
        set({ isCreating: creating });
      },

      setUpdating: (updating: boolean) => {
        set({ isUpdating: updating });
      },

      // Progress calculation
      calculateProgress: (checklistId: string) => {
        const { checklists } = get();
        const checklist = checklists.find(c => c.id === checklistId);
        if (checklist) {
          const completedItems = checklist.items.filter(
            item => item.isCompleted
          ).length;
          const progress =
            checklist.items.length > 0
              ? (completedItems / checklist.items.length) * 100
              : 0;

          get().updateChecklist(checklistId, {
            completedItems,
            progress: Math.round(progress),
          });
        }
      },

      calculateOverallProgress: () => {
        const { checklists } = get();
        const totalChecklists = checklists.length;
        const totalItems = checklists.reduce(
          (sum, checklist) => sum + checklist.totalItems,
          0
        );
        const completedItems = checklists.reduce(
          (sum, checklist) => sum + checklist.completedItems,
          0
        );
        const overallProgress =
          totalItems > 0 ? (completedItems / totalItems) * 100 : 0;
        const estimatedCompletionTime = checklists.reduce(
          (sum, checklist) => sum + checklist.estimatedCompletionTime,
          0
        );

        // Calculate efficiency (items completed per day)
        const efficiency =
          totalItems > 0 ? (completedItems / totalItems) * 100 : 0;

        set({
          progressStats: {
            totalChecklists,
            completedItems,
            totalItems,
            overallProgress: Math.round(overallProgress),
            estimatedCompletionTime,
            efficiency: Math.round(efficiency),
          },
        });
      },
    }),
    {
      name: 'checklist-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        checklists: state.checklists,
        currentChecklist: state.currentChecklist,
        progressStats: state.progressStats,
      }),
      onRehydrateStorage: () => state => {
        if (state) {
          // Convert date strings back to Date objects
          state.checklists = state.checklists.map(checklist => ({
            ...checklist,
            createdAt: new Date(checklist.createdAt),
            updatedAt: new Date(checklist.updatedAt),
            items: checklist.items.map(item => ({
              ...item,
              completedAt: item.completedAt
                ? new Date(item.completedAt)
                : undefined,
            })),
          }));

          if (state.currentChecklist) {
            state.currentChecklist = {
              ...state.currentChecklist,
              createdAt: new Date(state.currentChecklist.createdAt),
              updatedAt: new Date(state.currentChecklist.updatedAt),
              items: state.currentChecklist.items.map(item => ({
                ...item,
                completedAt: item.completedAt
                  ? new Date(item.completedAt)
                  : undefined,
              })),
            };
          }
        }
      },
    }
  )
);
