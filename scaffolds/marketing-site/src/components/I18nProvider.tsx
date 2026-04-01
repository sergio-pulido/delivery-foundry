'use client';

import { useEffect, useState } from 'react';
import i18n, { initI18n } from '../../i18n/config';

interface I18nProviderProps {
  children: React.ReactNode;
}

export default function I18nProvider({ children }: I18nProviderProps) {
  const [isInitialized, setIsInitialized] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initializeI18n = async () => {
      try {
        await initI18n();
        
        // Wait for the next tick to ensure translations are loaded
        await new Promise(resolve => setTimeout(resolve, 100));
        
        // Double-check that i18n is properly initialized
        if (i18n.isInitialized && i18n.language) {
          setIsInitialized(true);
        } else {
          throw new Error('i18n initialization incomplete');
        }
      } catch (error) {
        console.error('Failed to initialize i18n:', error);
        setError(error instanceof Error ? error.message : 'Unknown error');
        // Still set as initialized to prevent infinite loading
        setIsInitialized(true);
      }
    };

    initializeI18n();
  }, []);

  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading translations...</p>
        </div>
      </div>
    );
  }

  if (error) {
    console.warn('i18n initialization had errors, but continuing:', error);
  }

  return <>{children}</>;
}
