/**
 * Generic API Response Interface
 * Wrapper for all API responses
 */
export interface IApiResponse<T> {
  statusCode: number;
  message: string;
  data?: T;
  timestamp: string;
  path?: string;
}

/**
 * Paginated API Response Interface
 */
export interface IPaginatedResponse<T> {
  statusCode: number;
  message: string;
  data: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
  timestamp: string;
}

/**
 * Error Response Interface
 */
export interface IErrorResponse {
  statusCode: number;
  message: string | string[];
  error: string;
  timestamp: string;
  path?: string;
}
