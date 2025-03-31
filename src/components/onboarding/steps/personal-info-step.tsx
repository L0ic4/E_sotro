"use client";

import { useUserStore } from '@/store/user-store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { UserIcon } from 'lucide-react';

export default function PersonalInfoStep() {
  const { weight, age, gender, height, setUserData } = useUserStore();
  
  return (
    <Card className="border-none shadow-none ">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-water-100 dark:bg-water-900">
          <UserIcon className="h-6 w-6 text-water-500" />
        </div>
        <CardTitle>Informations personnelles</CardTitle>
        <CardDescription>
          Ces informations nous aideront à déterminer vos besoins en hydratation
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="weight">Poids (kg)</Label>
          <Input
            id="weight"
            type="number"
            placeholder="70"
            value={weight || ''}
            onChange={(e) => setUserData({ weight: Number(e.target.value) || null })}
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="age">Âge</Label>
          <Input
            id="age"
            type="number"
            placeholder="30"
            value={age || ''}
            onChange={(e) => setUserData({ age: Number(e.target.value) || null })}
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="height">Taille (cm) - Optionnel</Label>
          <Input
            id="height"
            type="number"
            placeholder="175"
            value={height || ''}
            onChange={(e) => setUserData({ height: Number(e.target.value) || null })}
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="gender">Genre</Label>
          <Select 
            value={gender || ''} 
            onValueChange={(value) => setUserData({ gender: value as 'male' | 'female' | 'other' })}
          >
            <SelectTrigger id="gender">
              <SelectValue placeholder="Sélectionner un genre" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Homme</SelectItem>
              <SelectItem value="female">Femme</SelectItem>
              <SelectItem value="other">Autre</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}