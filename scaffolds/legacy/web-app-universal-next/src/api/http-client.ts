// API Configuration
const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL || 'https://api.mynewprojectname.com'}/api`;

// Function to check if we should use local data
function shouldUseLocalData(): boolean {
  return process.env.NEXT_PUBLIC_USE_LOCAL_DATA === 'true' || !process.env.NEXT_PUBLIC_API_URL;
}

// API Error Handler
export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

// HTTP Client
export async function httpClient<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new ApiError(response.status, `HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(500, `Network error: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Export configuration
export { API_BASE_URL, shouldUseLocalData };
