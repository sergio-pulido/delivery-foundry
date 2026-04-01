// Environment configuration
export const config = {
  // APP_HOST configuration for different environments
  APP_HOST: process.env.NEXT_PUBLIC_APP_HOST || 'app.mynewprojectname.com',
  
  // Helper function to get the full URL for auth endpoints
  getAuthUrl: (endpoint: string) => {
    const protocol = process.env.NODE_ENV === 'production' ? 'https' : 'http';
    return `${protocol}://${config.APP_HOST}${endpoint}`;
  },
  
  // Environment detection
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
};

export default config;
