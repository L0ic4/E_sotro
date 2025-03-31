"use client";

import { useEffect, useState } from "react";
import { useUserStore } from "@/store/user-store";
import { useHydrationStore, HydrationEntry } from "@/store/hydration-store";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Activity,
  Calendar,
  ChevronDown,
  Droplet,
  Droplets,
  GlassWater,
  History,
  MoreVertical,
  Settings,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

export default function Dashboard() {
  const { dailyWaterGoal } = useUserStore();
  const {
    todayEntries,
    todayTotal,
    presetAmounts,
    addEntry,
    removeEntry,
    getProgress,
    history,
  } = useHydrationStore();
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);

  useEffect(() => {
    // Mettre à jour les stats au chargement de la page
    useHydrationStore.getState().updateTodayStats();
  }, []);

  // Formater en litres
  const formatWaterAmount = (ml: number) => {
    return (ml / 1000).toFixed(1) + " L";
  };

  // Formater pour l'affichage des pourcentages
  const formatProgress = (progress: number) => {
    return Math.round(progress) + "%";
  };

  // Préparer les données pour le graphique des 7 derniers jours
  const getWeeklyData = () => {
    const lastSevenDays = [...history]
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(-7);

    return lastSevenDays.map((day) => {
      const date = new Date(day.date);
      return {
        name: date.toLocaleDateString("fr-FR", { weekday: "short" }),
        amount: day.totalAmount / 1000, // Convertir en litres
        date: day.date,
      };
    });
  };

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

  // Supprimer une entrée
  const handleDeleteEntry = (entry: HydrationEntry) => {
    removeEntry(entry.id);

    toast.error("Entrée supprimée", {
      description: `${entry.amount} ml ont été retirés de votre suivi.`,
    });
  };

  // Formater l'heure pour les entrées
  const formatEntryTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="container mx-auto py-6 space-y-8">
      {/* En-tête */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Tableau de bord</h1>
        {/* <Button variant="ghost" size="icon">
          <Settings className="h-5 w-5" />
        </Button> */}
      </div>

      {/* Carte de progression */}
      <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center justify-between">
            <span>Aujourd'hui</span>
            <div className="text-sm font-normal text-muted-foreground">
              {new Date().toLocaleDateString("fr-FR", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Progression */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium">
                {formatWaterAmount(todayTotal)} /{" "}
                {formatWaterAmount(dailyWaterGoal)}
              </span>
              <span className="text-muted-foreground">
                {formatProgress(getProgress())}
              </span>
            </div>
            <Progress
              value={getProgress()}
              className="h-3 bg-blue-100 dark:bg-blue-950"
            >
              <div className="h-full bg-blue-500 rounded-full transition-all duration-500 ease-in-out"></div>
            </Progress>
          </div>

          {/* Icône selon le niveau de progression */}
          <div className="flex justify-center">
            <div className="relative">
              <GlassWater
                size={64}
                className={`${
                  getProgress() >= 100
                    ? "text-green-500"
                    : getProgress() >= 50
                    ? "text-blue-500"
                    : "text-blue-300"
                }`}
              />
              <span className="absolute -top-2 -right-2">
                {getProgress() >= 100 && (
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full dark:bg-green-900 dark:text-green-300">
                    Atteint !
                  </span>
                )}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Ajout rapide */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Ajout rapide</CardTitle>
          <CardDescription>
            Ajoutez rapidement de l'eau à votre suivi quotidien
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-3">
            {presetAmounts.map((amount) => (
              <Button
                key={amount}
                variant={selectedPreset === amount ? "default" : "outline"}
                className="h-16 flex flex-col gap-1"
                onClick={() => setSelectedPreset(amount)}
              >
                <Droplet className="h-4 w-4" />
                <span>{amount} ml</span>
              </Button>
            ))}
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" className="w-1/3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="flex items-center justify-center w-full">
                  <span>Type</span>
                  <ChevronDown className="ml-2 h-4 w-4" />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Eau</DropdownMenuItem>
                <DropdownMenuItem>Thé</DropdownMenuItem>
                <DropdownMenuItem>Café</DropdownMenuItem>
                <DropdownMenuItem>Jus</DropdownMenuItem>
                <DropdownMenuItem>Autre</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </Button>
          <Button
            className="w-2/3 bg-blue-500 hover:bg-blue-600"
            disabled={!selectedPreset}
            onClick={() => selectedPreset && handleAddWater(selectedPreset)}
          >
            <Droplets className="mr-2 h-4 w-4" />
            Ajouter
          </Button>
        </CardFooter>
      </Card>

      {/* Tabs pour l'historique et les stats */}
      <Tabs defaultValue="today">
        <TabsList className="grid grid-cols-2">
          <TabsTrigger value="today" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            Aujourd'hui
          </TabsTrigger>
          <TabsTrigger value="history" className="flex items-center gap-2">
            <History className="h-4 w-4" />
            Historique
          </TabsTrigger>
        </TabsList>

        {/* Tab aujourd'hui */}
        <TabsContent value="today" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Entrées d'aujourd'hui</CardTitle>
            </CardHeader>
            <CardContent>
              {todayEntries.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  Aucune entrée pour aujourd'hui.
                  <br />
                  Commencez à ajouter de l'eau !
                </div>
              ) : (
                <ScrollArea className="h-64 pr-4">
                  <div className="space-y-2">
                    {todayEntries
                      .slice()
                      .sort((a, b) => b.timestamp - a.timestamp)
                      .map((entry) => (
                        <div
                          key={entry.id}
                          className="flex items-center justify-between p-3 rounded-lg border"
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 rounded-full dark:bg-blue-900">
                              <GlassWater className="h-4 w-4 text-blue-600 dark:text-blue-300" />
                            </div>
                            <div>
                              <div className="font-medium">
                                {entry.amount} ml
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {formatEntryTime(entry.timestamp)}
                              </div>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteEntry(entry)}
                          >
                            <Trash2 className="h-4 w-4 text-muted-foreground" />
                          </Button>
                        </div>
                      ))}
                  </div>
                </ScrollArea>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab historique */}
        <TabsContent value="history" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Tendance hebdomadaire</CardTitle>
              <CardDescription>
                Visualisez votre consommation des 7 derniers jours
              </CardDescription>
            </CardHeader>
            <CardContent>
              {history.length < 2 ? (
                <div className="text-center py-12 text-muted-foreground">
                  Pas assez de données pour afficher un graphique.
                  <br />
                  Continuez à suivre votre hydratation !
                </div>
              ) : (
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={getWeeklyData()}
                      margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        opacity={0.3}
                      />
                      <XAxis dataKey="name" />
                      <YAxis
                        tickFormatter={(value) => `${value}L`}
                        domain={[0, "dataMax + 0.5"]}
                      />
                      <Tooltip
                        formatter={(value) => [`${value} L`, "Consommation"]}
                        labelFormatter={(label, payload) => {
                          if (payload && payload.length > 0) {
                            const data = payload[0].payload;
                            return `${label} - ${new Date(
                              data.date
                            ).toLocaleDateString("fr-FR")}`;
                          }
                          return label;
                        }}
                      />
                      <Bar
                        dataKey="amount"
                        fill="#3b82f6"
                        radius={[4, 4, 0, 0]}
                        barSize={30}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button
                variant="outline"
                className="w-full flex items-center gap-2"
              >
                <Calendar className="h-4 w-4" />
                Voir l'historique complet
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
