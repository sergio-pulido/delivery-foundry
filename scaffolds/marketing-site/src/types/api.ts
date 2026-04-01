export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiError {
  status: number;
  message: string;
  name: string;
}

export interface QueryParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  sector?: string;
  technology?: string;
  impact?: string;
}

export interface ChallengeQueryParams extends QueryParams {
  // Challenge-specific query parameters
}

export interface ProjectQueryParams extends QueryParams {
  // Project-specific query parameters
}
