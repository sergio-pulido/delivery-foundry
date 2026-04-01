'use client';

import { useTranslation } from 'react-i18next';
import { useState, useRef, useEffect } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'ca', name: 'Català', flag: '🏴󠁥󠁳󠁣󠁴󠁿' },
];

interface LanguageSwitcherProps {
  dropdownDirection?: 'up' | 'down';
  variant?: 'light' | 'dark';
}

export default function LanguageSwitcher({ dropdownDirection = 'down', variant = 'dark' }: LanguageSwitcherProps) {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLanguageChange = async (languageCode: string) => {
    try {
      if (i18n && typeof i18n.changeLanguage === 'function') {
        await i18n.changeLanguage(languageCode);
        console.log('Language changed to:', languageCode);
      } else {
        // Fallback method
        localStorage.setItem('i18nextLng', languageCode);
        window.location.reload();
      }
    } catch (error) {
      console.error('Error changing language:', error);
      // Fallback method
      localStorage.setItem('i18nextLng', languageCode);
      window.location.reload();
    }
    setIsOpen(false);
  };

  const textColorClass = variant === 'light' ? 'text-gray-300 hover:text-green-400' : 'text-gray-700 hover:text-gray-900';
  const dropdownBgClass = variant === 'light' ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-200';
  const dropdownTextClass = variant === 'light' ? 'text-gray-300' : 'text-gray-700';
  const dropdownHoverClass = variant === 'light' ? 'hover:bg-gray-700' : 'hover:bg-gray-50';
  const activeClass = variant === 'light' ? 'bg-green-900/50 text-green-400' : 'bg-green-50 text-green-700';

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center space-x-1 transition-colors focus:outline-none ${textColorClass}`}
        aria-label="Language selector"
        aria-expanded={isOpen}
      >
        <span className="text-sm">{currentLanguage.flag}</span>
        <span className="text-sm font-medium">{currentLanguage.code.toUpperCase()}</span>
        {isOpen ? (
          <ChevronUpIcon className="h-3 w-3" />
        ) : (
          <ChevronDownIcon className="h-3 w-3" />
        )}
      </button>

      {isOpen && (
        <div className={`absolute left-0 w-32 ${dropdownBgClass} rounded-md shadow-lg py-1 z-[9999] border ${dropdownDirection === 'up' 
            ? 'bottom-full mb-1' 
            : 'top-full mt-1'
        }`}>
          {languages.map((language) => (
            <button
              key={language.code}
              onClick={() => handleLanguageChange(language.code)}
              className={`flex items-center space-x-2 w-full px-3 py-2 text-sm transition-colors ${
                i18n.language === language.code
                  ? activeClass
                  : `${dropdownTextClass} ${dropdownHoverClass}`
              }`}
            >
              <span className="text-sm">{language.flag}</span>
              <span className="text-sm">{language.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
