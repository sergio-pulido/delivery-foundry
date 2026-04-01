// Simple Tailwind config without tenant dependencies
export function generateTailwindConfig() {
  return {
    theme: {
      extend: {
        colors: {
          primary: {
            50: '#eff6ff',
            100: '#dbeafe',
            200: '#bfdbfe',
            300: '#93c5fd',
            400: '#60a5fa',
            500: '#3b82f6',
            600: '#2563eb',
            700: '#1d4ed8',
            800: '#1e40af',
            900: '#1e3a8a',
          },
          secondary: {
            50: '#f8fafc',
            100: '#f1f5f9',
            200: '#e2e8f0',
            300: '#cbd5e1',
            400: '#94a3b8',
            500: '#64748b',
            600: '#475569',
            700: '#334155',
            800: '#1e293b',
            900: '#0f172a',
          },
        },
        fontFamily: {
          'format-grotesk': ['Format Grotesk', 'sans-serif'],
          'whyte-inktrap': ['Whyte Inktrap', 'sans-serif'],
        },
      },
    },
  };
}

// Predefined color schemes for the application
export const colorSchemes = {
  primary: {
    primary: '#2563eb', // blue-600
    secondary: '#1e293b', // slate-800
  },
  default: {
    primary: '#2563eb', // blue-600
    secondary: '#1e293b', // slate-800
  },
};
