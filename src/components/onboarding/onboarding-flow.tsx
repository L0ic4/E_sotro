"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useUserStore } from "@/store/user-store";
import { Button } from "@/components/ui/button";
import { setupInitialNotifications } from "../../lib/notification";
import PersonalInfoStep from "./steps/personal-info-step";
import ActivityClimateStep from "./steps/activity-climate-step";
import NotificationsStep from "./steps/notifications-step";
import FinalStep from "./steps/final-step";
import { toast } from "sonner";

// Animation variants pour les transitions entre les étapes
const pageVariants = {
  initial: { x: 100, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: -100, opacity: 0 },
};

export default function OnboardingFlow() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const {
    setUserData,
    calculateDailyWaterGoal,
    weight,
    age,
    gender,
    activityLevel,
    climate,
    reminderFrequency,
  } = useUserStore();

  // Progression totale de l'onboarding
  const totalSteps = 4;

  // Gérer la progression dans l'onboarding
  const handleNext = () => {
    // Validation spécifique à chaque étape
    if (currentStep === 0) {
      if (!weight || !age || !gender) {
        toast("Veuillez remplir tous les champs pour continuer.");
        return;
      }
    } else if (currentStep === 1) {
      if (!activityLevel || !climate) {
        toast("Veuillez sélectionner votre niveau d'activité et votre climat.");
        return;
      }
    }

    // Si c'est la dernière étape, compléter l'onboarding
    if (currentStep === totalSteps - 1) {
      completeOnboarding();
      return;
    }

    // Passer à l'étape suivante
    setCurrentStep((prev) => prev + 1);
  };

  // Revenir à l'étape précédente
  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  // Finaliser l'onboarding
  const completeOnboarding = async () => {
    try {
      // Calculer l'objectif d'eau quotidien
      calculateDailyWaterGoal();

      // Configurer les notifications
      await setupInitialNotifications(reminderFrequency);

      // Marquer l'onboarding comme terminé
      setUserData({ hasCompletedOnboarding: true });

      // Rediriger vers le tableau de bord
      router.push("/dashboard");

      toast("Votre profil d'hydratation a été créé avec succès.");
    } catch (error) {
      console.error("Error completing onboarding:", error);
      toast("Impossible de finaliser la configuration. Veuillez réessayer.");
    }
  };

  // Rendu des étapes en fonction de la progression
  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <PersonalInfoStep />;
      case 1:
        return <ActivityClimateStep />;
      case 2:
        return <NotificationsStep />;
      case 3:
        return <FinalStep />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Indicateur de progression - Centré */}
      <div className="w-full mb-8 flex flex-col items-center">
        <div className="flex justify-center w-full mb-2">
          <div className="flex w-full max-w-md">
            {Array.from({ length: totalSteps }).map((_, index) => (
              <div
                key={index}
                className={`flex-1 h-1 mx-1 rounded-full ${
                  index <= currentStep
                    ? "bg-blue-400"
                    : "bg-gray-600 dark:bg-blue-100"
                }`}
              />
            ))}
          </div>
        </div>
        <p className="text-sm text-center text-muted-foreground">
          Étape {currentStep + 1} sur {totalSteps}
        </p>
      </div>

      {/* Contenu de l'étape actuelle */}
      <div className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Boutons de navigation */}
      <div className="flex justify-between mt-8">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentStep === 0}
        >
          Précédent
        </Button>

        <Button onClick={handleNext}>
          {currentStep === totalSteps - 1 ? "Terminer" : "Suivant"}
        </Button>
      </div>
    </div>
  );
}
