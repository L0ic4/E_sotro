import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { StorageService } from "../lib/storage";

export type ActivityLevel =
  | "sedentary"
  | "light"
  | "moderate"
  | "active"
  | "very-active";
export type ClimateType = "cold" | "moderate" | "hot" | "very-hot";

interface UserState {
  // Données utilisateur
  weight: number | null;
  age: number | null;
  height: number | null;
  gender: "male" | "female" | "other" | null;
  activityLevel: ActivityLevel | null;
  climate: ClimateType | null;

  // Objectifs quotidiens
  dailyWaterGoal: number; // en ml
  reminderFrequency: number; // en minutes

  // État d'onboarding
  hasCompletedOnboarding: boolean;

  // Actions
  setUserData: (data: Partial<UserState>) => void;
  calculateDailyWaterGoal: () => void;
  resetUserData: () => void;
}

const DEFAULT_WATER_GOAL = 2000; // 2 litres par défaut

// Facteurs de multiplication pour le calcul de l'eau nécessaire
const ACTIVITY_FACTORS = {
  sedentary: 1,
  light: 1.1,
  moderate: 1.2,
  active: 1.3,
  "very-active": 1.4,
};

const CLIMATE_FACTORS = {
  cold: 1,
  moderate: 1.1,
  hot: 1.2,
  "very-hot": 1.3,
};

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      // Valeurs par défaut
      weight: null,
      age: null,
      height: null,
      gender: null,
      activityLevel: null,
      climate: null,
      dailyWaterGoal: DEFAULT_WATER_GOAL,
      reminderFrequency: 60, // 1 heure par défaut
      hasCompletedOnboarding: false,

      // Mettre à jour les données utilisateur
      setUserData: (data) => set({ ...data }),

      // Calculer l'objectif d'eau quotidien basé sur les données utilisateur
      calculateDailyWaterGoal: () => {
        const { weight, activityLevel, climate, gender, age } = get();

        // Vérifier si nous avons les données nécessaires
        if (!weight || !activityLevel || !climate) {
          set({ dailyWaterGoal: DEFAULT_WATER_GOAL });
          return;
        }

        // Formule de base: 35ml * poids (kg)
        const baseAmount = weight * 35;

        // Appliquer les facteurs d'activité et de climat
        const activityFactor = ACTIVITY_FACTORS[activityLevel] || 1;
        const climateFactor = CLIMATE_FACTORS[climate] || 1;

        // Ajuster en fonction de l'âge (diminuer légèrement pour les personnes plus âgées)
        const ageFactor = age && age > 65 ? 0.9 : 1;

        // Ajuster en fonction du genre (les hommes ont tendance à avoir besoin de plus d'eau)
        const genderFactor = gender === "male" ? 1.1 : 1;

        // Calculer l'objectif final
        const calculatedGoal = Math.round(
          baseAmount * activityFactor * climateFactor * ageFactor * genderFactor
        );

        // Mettre à jour l'objectif
        set({ dailyWaterGoal: calculatedGoal });
      },

      // Réinitialiser les données utilisateur
      resetUserData: () =>
        set({
          weight: null,
          age: null,
          height: null,
          gender: null,
          activityLevel: null,
          climate: null,
          dailyWaterGoal: DEFAULT_WATER_GOAL,
          reminderFrequency: 60,
          hasCompletedOnboarding: false,
        }),
    }),
    {
      name: "hydra-remind-user",
      storage: createJSONStorage(() => StorageService),
    }
  )
);
