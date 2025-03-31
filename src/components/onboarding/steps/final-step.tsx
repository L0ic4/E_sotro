"use client";

import { useUserStore } from "@/store/user-store";
import {
  Card,
  CardDescription,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { motion } from "framer-motion";
import { Droplet, GlassWater, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function FinalStep() {
  const {
    dailyWaterGoal,
    weight,
    activityLevel,
    climate,
    calculateDailyWaterGoal,
  } = useUserStore();

  useEffect(() => {
    calculateDailyWaterGoal();
  }, [calculateDailyWaterGoal]);

  // Animation de goutte d'eau
  const dropVariants = {
    initial: { opacity: 0, y: -20 },
    animate: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.2, duration: 0.5 },
    }),
  };

  // Formater l'objectif d'eau en litres
  const formatWaterGoal = (ml: number) => {
    return (ml / 1000).toFixed(1) + " L";
  };

  // Obtenir le message de niveau d'activité
  const getActivityLabel = (level: string | null) => {
    switch (level) {
      case "sedentary":
        return "sédentaire";
      case "light":
        return "légèrement actif";
      case "moderate":
        return "modérément actif";
      case "active":
        return "très actif";
      case "very-active":
        return "extrêmement actif";
      default:
        return "";
    }
  };

  // Obtenir le message de climat
  const getClimateLabel = (climate: string | null) => {
    switch (climate) {
      case "cold":
        return "froid";
      case "moderate":
        return "modéré";
      case "hot":
        return "chaud";
      case "very-hot":
        return "très chaud";
      default:
        return "";
    }
  };

  return (
    <Card className="border-none shadow-none text-center">
      <CardHeader>
        <motion.div
          className="mx-auto mb-6 flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
        >
          <div className="relative">
            <GlassWater size={64} className="text-water-500" />
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                custom={i}
                variants={dropVariants}
                initial="initial"
                animate="animate"
                className="absolute"
                style={{
                  top: -20,
                  left: 20 + i * 12,
                }}
              >
                <Droplet size={16} className="text-water-400 water-drop" />
              </motion.div>
            ))}
          </div>
        </motion.div>
        <CardTitle className="text-2xl">Félicitations !</CardTitle>
        <CardDescription className="text-base">
          Votre profil d'hydratation est prêt
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="bg-water-100 dark:bg-water-900/50 p-4 rounded-lg"
        >
          <h3 className="text-xl font-bold text-water-700 dark:text-water-300 mb-2">
            Votre objectif quotidien
          </h3>
          <p className="text-3xl font-bold text-water-500">
            {formatWaterGoal(dailyWaterGoal)}
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Basé sur vos données personnelles
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-left space-y-2"
        >
          <p className="text-sm text-muted-foreground">
            <strong>Profil :</strong> {weight} kg,{" "}
            {getActivityLabel(activityLevel)}, climat {getClimateLabel(climate)}
          </p>

          <p className="text-sm">
            Nous vous enverrons des rappels pour vous aider à atteindre cet
            objectif. Vous pourrez ajuster tous ces paramètres dans les
            réglages.
          </p>

          <p className="text-sm">
            Commencez dès maintenant à suivre votre consommation d'eau pour
            améliorer votre santé et votre bien-être.
          </p>
        </motion.div>
      </CardContent>
    </Card>
  );
}
