import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // Nécessaire pour Capacitor
  distDir: "out",
  images: {
    unoptimized: true, // Nécessaire pour le build statique
  },
  // Assurez-vous que le script d'analyse côté serveur n'interfère pas avec Capacitor
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
