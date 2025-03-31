// hooks/useStatusBar.ts
import { useEffect } from 'react';
import { StatusBar } from '@capacitor/status-bar';
import { Capacitor } from '@capacitor/core';

export function useStatusBar(hidden = true) {
  useEffect(() => {
    const hideStatusBar = async () => {
      if (Capacitor.isNativePlatform()) {
        try {
          if (hidden) {
            // Hide the status bar
            await StatusBar.hide();
            
            // Add listener for scroll events to rehide the status bar
            const handleScroll = () => {
              StatusBar.hide().catch(console.error);
            };
            
            document.addEventListener('scroll', handleScroll, true);
            
            // Additional event that might trigger status bar
            window.addEventListener('touchmove', handleScroll, { passive: true });
            
            return () => {
              document.removeEventListener('scroll', handleScroll, true);
              window.removeEventListener('touchmove', handleScroll);
            };
          } else {
            await StatusBar.show();
          }
        } catch (err) {
          console.error('Error managing status bar:', err);
        }
      }
    };

    hideStatusBar();
  }, [hidden]);
}