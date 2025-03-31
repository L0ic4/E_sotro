import { Storage } from '@capacitor/storage';

// Service pour gérer le stockage local avec Capacitor
export const StorageService = {
  // Personnalisation de l'interface de stockage pour être compatible avec Zustand
  getItem: async (name: string): Promise<string | null> => {
    try {
      const { value } = await Storage.get({ key: name });
      return value;
    } catch (error) {
      console.error('Error retrieving data from storage:', error);
      return null;
    }
  },
  
  setItem: async (name: string, value: string): Promise<void> => {
    try {
      await Storage.set({ key: name, value });
    } catch (error) {
      console.error('Error saving data to storage:', error);
    }
  },
  
  removeItem: async (name: string): Promise<void> => {
    try {
      await Storage.remove({ key: name });
    } catch (error) {
      console.error('Error removing data from storage:', error);
    }
  },
};

// Fonctions utilitaires supplémentaires pour le stockage
export const saveData = async <T>(key: string, data: T): Promise<void> => {
  try {
    await Storage.set({
      key,
      value: JSON.stringify(data),
    });
  } catch (error) {
    console.error(`Error saving ${key} data:`, error);
  }
};

export const getData = async <T>(key: string, defaultValue: T): Promise<T> => {
  try {
    const { value } = await Storage.get({ key });
    return value ? JSON.parse(value) : defaultValue;
  } catch (error) {
    console.error(`Error retrieving ${key} data:`, error);
    return defaultValue;
  }
};

export const clearData = async (key: string): Promise<void> => {
  try {
    await Storage.remove({ key });
  } catch (error) {
    console.error(`Error clearing ${key} data:`, error);
  }
};