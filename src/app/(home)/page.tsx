"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/store/user-store";
import { Droplets } from "lucide-react";
import OnboardingFlow from "../../components/onboarding/onboarding-flow";
import LoadingScreen from "@/components/loading/loading";
import { StatusBar, Style } from "@capacitor/status-bar";

export default function Home() {
  const router = useRouter();
  const { hasCompletedOnboarding } = useUserStore();
  const [isLoading, setIsLoading] = useState(true);

  // Vérifier si l'onboarding a été complété et rediriger si c'est le cas
  useEffect(() => {
    // Petit délai pour permettre l'hydratation du state
    const timer = setTimeout(() => {
      if (hasCompletedOnboarding) {
        router.push("/dashboard");
      }
      setIsLoading(false);
    }, 1000);
    const setupStatusBar = async () => {
      try {
        await StatusBar.hide();
        // Or hide it completely:
        // await StatusBar.hide();
      } catch (err) {
        // Web fallback or error handling
      }
    };
    setupStatusBar();

    return () => clearTimeout(timer);
  }, [hasCompletedOnboarding, router]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (hasCompletedOnboarding) {
    return null; // Redirection gérée par l'effet ci-dessus
  }

  return (
    <div className="flex flex-col min-h-screen">
      <header className="py-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block"
        >
          <Droplets size={48} className="mx-auto text-water-500" />
          <h1 className="mt-2 text-3xl font-bold">e-sotro</h1>
          <p className="mt-1 text-muted-foreground">
            Restez hydraté, restez en bonne santé
          </p>
        </motion.div>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex-1"
      >
        <OnboardingFlow />
      </motion.div>
    </div>
  );
}
