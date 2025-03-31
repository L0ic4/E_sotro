"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";
import {
  CheckCircle,
  Coffee,
  Droplet,
  Droplets,
  GlassWater,
  Milk,
  PillBottle,
} from "lucide-react";
import { useHydrationStore } from "@/store/hydration-store";
import { Haptics, ImpactStyle } from "@capacitor/haptics";
import { toast } from "sonner";

export const AddWater = ({ selectedPreset, setSelectedPreset }) => {
  const { presetAmounts, addEntry, removeEntry, getProgress } =
    useHydrationStore();

  // Ajouter une entrée d'eau
  const handleAddWater = (amount: number) => {
    addEntry(amount);
    setSelectedPreset(null);

    toast.success("Hydratation ajoutée !", {
      description: `${amount} ml ajoutés à votre suivi.`,
      action: {
        label: "Annuler",
        onClick: () => {
          // Annuler la dernière entrée
          const lastEntry = useHydrationStore
            .getState()
            .todayEntries.slice(-1)[0];
          if (lastEntry) removeEntry(lastEntry.id);
        },
      },
    });
  };

  const playWaterSound = () => {
    const audio = new Audio("/sounds/water.mp3");
    audio.play();
  };

  const handleClick = () => {
    // Vibrate
    Haptics.impact({ style: ImpactStyle.Light });

    // Play water sound
    playWaterSound();

    // Your existing function
    if (selectedPreset) handleAddWater(selectedPreset);
  };

  return (
    <Card className="relative">
      {getProgress() == 100 && (
        <div className="absolute inset-0 bg-gray-200 bg-opacity-70 dark:bg-gray-800 dark:bg-opacity-80 flex flex-col items-center justify-center z-10 rounded-lg">
          <CheckCircle className="h-12 w-12 text-green-500 mb-2" />
          <p className="font-medium text-gray-800 dark:text-gray-200">
            Objectif atteint pour aujourd&apos;hui!
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            N&apos;abusez pas de l&apos;eau
          </p>
        </div>
      )}
      <CardHeader>
        <CardTitle className="text-lg">Ajout rapide</CardTitle>
        <CardDescription>
          Ajoutez rapidement de l&apos;eau à votre suivi quotidien
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-3">
          {presetAmounts.map((amount) => {
            // Choose different icons based on the amount
            let icon;
            let iconSize = "h-4 w-4"; // Default size

            switch (amount) {
              case 200:
                icon = <GlassWater className={iconSize} />; // Small cup/glass
                break;
              case 330:
                icon = <Coffee className={iconSize} />; // Medium cup
                break;
              case 500:
                icon = <PillBottle className={iconSize} />; // Small bottle
                break;
              case 750:
                iconSize = "h-5 w-5"; // Slightly larger for the big bottle
                icon = <Milk className={iconSize} />; // Large bottle
                break;
              default:
                icon = <Droplet className={iconSize} />; // Fallback
            }

            return (
              <Button
                key={amount}
                variant={selectedPreset === amount ? "default" : "outline"}
                className="h-16 flex flex-col gap-1"
                onClick={() => setSelectedPreset(amount)}
                disabled={getProgress() == 100}
              >
                {icon}
                <span>{amount} ml</span>
              </Button>
            );
          })}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button
          className="w-full bg-blue-500 hover:bg-blue-600"
          disabled={!selectedPreset || getProgress() == 100}
          onClick={handleClick}
        >
          <Droplets className="mr-2 h-4 w-4" />
          Ajouter
        </Button>
      </CardFooter>
    </Card>
  );
};
