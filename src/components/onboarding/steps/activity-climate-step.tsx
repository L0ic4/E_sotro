"use client";

import { useUserStore, ActivityLevel, ClimateType } from '@/store/user-store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ActivityIcon, CloudSunIcon } from 'lucide-react';

export default function ActivityClimateStep() {
  const { activityLevel, climate, setUserData } = useUserStore();
  
  return (
    <Card className="border-none shadow-none">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-water-100 dark:bg-water-900">
          <ActivityIcon className="h-6 w-6 text-water-500" />
        </div>
        <CardTitle>Activité et environnement</CardTitle>
        <CardDescription>
          Votre niveau d'activité et votre climat influencent vos besoins en hydratation
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-4">
          <Label htmlFor="activity-level">Niveau d'activité</Label>
          <Select 
            value={activityLevel || ''} 
            onValueChange={(value) => setUserData({ activityLevel: value as ActivityLevel })}
          >
            <SelectTrigger id="activity-level">
              <SelectValue placeholder="Sélectionner un niveau d'activité" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sedentary">Sédentaire (peu ou pas d'exercice)</SelectItem>
              <SelectItem value="light">Légèrement actif (exercice léger 1-3j/sem)</SelectItem>
              <SelectItem value="moderate">Modérément actif (exercice modéré 3-5j/sem)</SelectItem>
              <SelectItem value="active">Très actif (exercice intense 6-7j/sem)</SelectItem>
              <SelectItem value="very-active">Extrêmement actif (exercice très intense, travail physique)</SelectItem>
            </SelectContent>
          </Select>
          <p className="text-sm text-muted-foreground">
            Cette information nous aide à ajuster vos besoins en hydratation en fonction de votre dépense énergétique.
          </p>
        </div>
        
        <div className="space-y-4">
          <Label htmlFor="climate" className="flex items-center gap-2">
            <CloudSunIcon className="h-4 w-4" />
            Climat
          </Label>
          <Select 
            value={climate || ''} 
            onValueChange={(value) => setUserData({ climate: value as ClimateType })}
          >
            <SelectTrigger id="climate">
              <SelectValue placeholder="Sélectionner votre climat" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="cold">Froid (régulièrement en dessous de 10°C)</SelectItem>
              <SelectItem value="moderate">Modéré (entre 10°C et 25°C)</SelectItem>
              <SelectItem value="hot">Chaud (régulièrement au-dessus de 25°C)</SelectItem>
              <SelectItem value="very-hot">Très chaud (régulièrement au-dessus de 30°C)</SelectItem>
            </SelectContent>
          </Select>
          <p className="text-sm text-muted-foreground">
            La température de votre environnement affecte votre taux de transpiration et donc vos besoins en eau.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}