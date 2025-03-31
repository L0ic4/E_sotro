"use client";
import React, { useState, useEffect } from "react";
import { Droplets } from "lucide-react";
import { motion } from "framer-motion";
import tipsData from "../../data/tips-data.json";

const LoadingScreen = () => {
  const [tip, setTip] = useState("");

  useEffect(() => {
    // Sélectionner un conseil aléatoire
    const randomTip =
      tipsData.tips[Math.floor(Math.random() * tipsData.tips.length)];
    setTip(randomTip);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen px-4 bg-gray-50 dark:bg-gray-900">
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <Droplets size={64} className="text-blue-500 dark:text-blue-400" />
      </motion.div>

      <h1 className="mt-4 text-2xl font-bold text-center text-gray-900 dark:text-white">
        e-sotro
      </h1>
      <p className="text-gray-500 dark:text-gray-400 text-center mb-6">
        Chargement...
      </p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="max-w-md"
      >
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
          <p className="text-sm text-gray-700 dark:text-gray-200 text-center italic">
            « {tip} »
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default LoadingScreen;
