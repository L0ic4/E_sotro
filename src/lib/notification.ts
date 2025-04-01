import { LocalNotifications, ScheduleOptions, PendingLocalNotificationSchema } from '@capacitor/local-notifications';
import { Capacitor } from '@capacitor/core';

// Vérifier si nous sommes dans un environnement Web ou natif
const isNative = () => {
  return Capacitor.isNativePlatform();
};

// Service pour gérer les notifications
export const NotificationsService = {
  // Demander les permissions de notification
  requestPermissions: async (): Promise<boolean> => {
    if (!isNative()) return false;
    
    try {
      const { display } = await LocalNotifications.requestPermissions();
      return display === 'granted';
    } catch (error) {
      console.error('Error requesting notification permissions:', error);
      return false;
    }
  },
  
  // Vérifier si les notifications sont autorisées
  checkPermissions: async (): Promise<boolean> => {
    if (!isNative()) return false;
    
    try {
      const { display } = await LocalNotifications.checkPermissions();
      return display === 'granted';
    } catch (error) {
      console.error('Error checking notification permissions:', error);
      return false;
    }
  },
  
  // Planifier une notification
  scheduleNotification: async (options: ScheduleOptions): Promise<void> => {
    if (!isNative()) return;
    
    try {
      await LocalNotifications.schedule(options);
    } catch (error) {
      console.error('Error scheduling notification:', error);
    }
  },
  
  // Planifier des rappels d'hydratation récurrents
  scheduleHydrationReminders: async (intervalMinutes: number, message: string = "N'oubliez pas de boire de l'eau !"): Promise<void> => {
    if (!isNative()) return;
    
    try {
      // Annuler les notifications existantes avant d'en créer de nouvelles
      await NotificationsService.cancelAllNotifications();
      
      // Créer des notifications pour les prochaines 24 heures
      const notifications = [];
      const now = new Date();
      
      // Planifier des notifications pour les 8 heures d'éveil (de 8h à 22h)
      const startHour = 8;
      const endHour = 22;
      
      for (let hour = startHour; hour <= endHour; hour++) {
        // Calculer combien de notifications par heure en fonction de l'intervalle
        const notificationsPerHour = 60 / intervalMinutes;
        
        for (let i = 0; i < notificationsPerHour; i++) {
          const scheduledTime = new Date();
          scheduledTime.setHours(hour);
          scheduledTime.setMinutes(i * intervalMinutes);
          
          // S'assurer que la notification est dans le future
          if (scheduledTime <= now) continue;
          
          notifications.push({
            id: hour * 100 + i,
            title: 'e-sotro',
            body: message,
            schedule: {
              at: scheduledTime,
              allowWhileIdle: true,
            },
          });
        }
      }
      
      if (notifications.length > 0) {
        await LocalNotifications.schedule({
          notifications,
        });
      }
    } catch (error) {
      console.error('Error scheduling hydration reminders:', error);
    }
  },
  
  // Obtenir toutes les notifications en attente
  getPendingNotifications: async (): Promise<PendingLocalNotificationSchema[]> => {
    if (!isNative()) return [];
    
    try {
      const { notifications } = await LocalNotifications.getPending();
      return notifications;
    } catch (error) {
      console.error('Error getting pending notifications:', error);
      return [];
    }
  },
  
  // Annuler toutes les notifications
  cancelAllNotifications: async (): Promise<void> => {
    if (!isNative()) return;
    
    try {
      await LocalNotifications.cancel({ notifications: [] });
    } catch (error) {
      console.error('Error canceling notifications:', error);
    }
  },
};

// Hook personnalisé pour les notifications (sera développé dans le dossier hooks)
export const setupInitialNotifications = async (reminderFrequency: number): Promise<void> => {
  const hasPermission = await NotificationsService.checkPermissions();
  
  if (hasPermission) {
    await NotificationsService.scheduleHydrationReminders(reminderFrequency);
  }
};