"use client";

import { useEffect, useState } from "react";
import { useUserStore } from "@/store/user-store";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { BellIcon } from "lucide-react";
import { NotificationsService } from "../../../lib/notification";

export default function NotificationsStep() {
  const { reminderFrequency, setUserData } = useUserStore();
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Vérifier les permissions de notifications
  useEffect(() => {
    const checkPermissions = async () => {
      const permission = await NotificationsService.checkPermissions();
      setHasPermission(permission);
    };

    checkPermissions();
  }, []);

  // Demander les permissions de notifications
  const requestPermissions = async () => {
    setIsLoading(true);
    try {
      const permission = await NotificationsService.requestPermissions();
      setHasPermission(permission);
    } catch (error) {
      console.error("Error requesting permissions:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Gérer les changements de fréquence des rappels
  const handleFrequencyChange = (value: number[]) => {
    setUserData({ reminderFrequency: value[0] });
  };

  return (
    <Card className="border-none shadow-none">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-water-100 dark:bg-water-900">
          <BellIcon className="h-6 w-6 text-water-500" />
        </div>
        <CardTitle>Rappels d'hydratation</CardTitle>
        <CardDescription>
          Configurez vos rappels pour ne jamais oublier de boire
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="notifications" className="text-base">
              Activer les rappels
            </Label>
            <Button
              variant="outline"
              size="sm"
              onClick={requestPermissions}
              disabled={isLoading || hasPermission === true}
            >
              {hasPermission
                ? "Permissions accordées"
                : "Autoriser les notifications"}
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            Recevez des rappels pour rester hydraté tout au long de la journée
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <Label htmlFor="frequency" className="text-base mb-6">
              Fréquence des rappels
            </Label>
            <p className="text-sm text-muted-foreground mb-6">
              À quelle fréquence souhaitez-vous recevoir des rappels?
            </p>
            <div className="space-y-4">
              <Slider
                id="frequency"
                defaultValue={[reminderFrequency]}
                min={30}
                max={120}
                step={15}
                onValueChange={handleFrequencyChange}
                disabled={!hasPermission}
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>30 min</span>
                <span>60 min</span>
                <span>90 min</span>
                <span>120 min</span>
              </div>
            </div>
            <p className="mt-4 text-center font-medium">
              {reminderFrequency} minutes
            </p>
          </div>

          {/* <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="quiet-hours" className="text-base">
                Ne pas déranger
              </Label>
              <p className="text-sm text-muted-foreground">
                Pas de notifications pendant la nuit (22h - 8h)
              </p>
            </div>
            <Switch id="quiet-hours" checked={true} disabled />
          </div> */}
        </div>
      </CardContent>
    </Card>
  );
}
