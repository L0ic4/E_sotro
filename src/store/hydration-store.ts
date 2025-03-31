import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { StorageService } from '@/lib/storage';
import { useUserStore } from './user-store';

// Types pour les entrées d'hydratation
export interface HydrationEntry {
  id: string;
  timestamp: number; // Timestamp Unix
  amount: number; // Quantité d'eau en ml
  type: 'water' | 'tea' | 'coffee' | 'juice' | 'other';
}

// Type pour un historique quotidien
export interface DailyHydrationData {
  date: string; // Format YYYY-MM-DD
  totalAmount: number;
  entries: HydrationEntry[];
}

interface HydrationState {
  // Données courantes
  todayEntries: HydrationEntry[];
  todayTotal: number;
  
  // Historique des 30 derniers jours
  history: DailyHydrationData[];
  
  // Vases d'eau prédéfinis (ml)
  presetAmounts: number[];
  
  // Actions
  addEntry: (amount: number, type?: HydrationEntry['type']) => void;
  removeEntry: (id: string) => void;
  resetToday: () => void;
  setPresetAmounts: (amounts: number[]) => void;
  updateTodayStats: () => void;
  getProgress: () => number;
}

// Helper pour obtenir la date actuelle au format YYYY-MM-DD
const getTodayDate = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

// Helper pour calculer si une entrée est d'aujourd'hui
const isToday = (timestamp: number) => {
  const today = getTodayDate();
  const entryDate = new Date(timestamp);
  const entryDateStr = `${entryDate.getFullYear()}-${String(entryDate.getMonth() + 1).padStart(2, '0')}-${String(entryDate.getDate()).padStart(2, '0')}`;
  return today === entryDateStr;
};

export const useHydrationStore = create<HydrationState>()(
  persist(
    (set, get) => ({
      todayEntries: [],
      todayTotal: 0,
      history: [],
      presetAmounts: [200, 330, 500, 750],
      
      // Ajouter une entrée d'hydratation
      addEntry: (amount, type = 'water') => {
        const newEntry: HydrationEntry = {
          id: Date.now().toString(),
          timestamp: Date.now(),
          amount,
          type,
        };
        
        set((state) => {
          const updatedEntries = [...state.todayEntries, newEntry];
          const updatedTotal = state.todayTotal + amount;
          
          return {
            todayEntries: updatedEntries,
            todayTotal: updatedTotal,
          };
        });
        
        // Mettre à jour l'historique
        get().updateTodayStats();
      },
      
      // Supprimer une entrée
      removeEntry: (id) => {
        set((state) => {
          const entryToRemove = state.todayEntries.find(entry => entry.id === id);
          if (!entryToRemove) return state;
          
          const updatedEntries = state.todayEntries.filter(entry => entry.id !== id);
          const updatedTotal = state.todayTotal - entryToRemove.amount;
          
          return {
            todayEntries: updatedEntries,
            todayTotal: updatedTotal >= 0 ? updatedTotal : 0,
          };
        });
        
        // Mettre à jour l'historique
        get().updateTodayStats();
      },
      
      // Réinitialiser les données du jour
      resetToday: () => {
        set({
          todayEntries: [],
          todayTotal: 0,
        });
        
        // Mettre à jour l'historique
        get().updateTodayStats();
      },
      
      // Définir les quantités prédéfinies
      setPresetAmounts: (amounts) => {
        set({ presetAmounts: amounts });
      },
      
      // Mettre à jour les statistiques du jour dans l'historique
      updateTodayStats: () => {
        const { todayEntries, todayTotal, history } = get();
        const todayDate = getTodayDate();
        
        // Filtrer les entrées qui sont d'aujourd'hui (au cas où)
        const validTodayEntries = todayEntries.filter(entry => isToday(entry.timestamp));
        
        // Vérifier si nous avons déjà une entrée pour aujourd'hui dans l'historique
        const existingIndex = history.findIndex(item => item.date === todayDate);
        
        set((state) => {
          let newHistory = [...state.history];
          
          if (existingIndex >= 0) {
            // Mettre à jour l'entrée existante
            newHistory[existingIndex] = {
              date: todayDate,
              totalAmount: todayTotal,
              entries: validTodayEntries,
            };
          } else {
            // Ajouter une nouvelle entrée pour aujourd'hui
            newHistory.push({
              date: todayDate,
              totalAmount: todayTotal,
              entries: validTodayEntries,
            });
            
            // Limiter l'historique aux 30 derniers jours
            if (newHistory.length > 30) {
              newHistory = newHistory.slice(-30);
            }
          }
          
          return { history: newHistory };
        });
      },
      
      // Calculer le pourcentage de progression vers l'objectif journalier
      getProgress: () => {
        const { todayTotal } = get();
        const { dailyWaterGoal } = useUserStore.getState(); // Using the imported store directly
        
        if (!dailyWaterGoal || dailyWaterGoal <= 0) return 0;
        
        const progress = (todayTotal / dailyWaterGoal) * 100;
        return Math.min(progress, 100); // Cap at 100%
      },
    }),
    {
      name: 'hydra-remind-hydration',
      storage: StorageService,
    }
  )
);