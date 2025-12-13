/**
 * API Sister - Client Interfaces
 * Generated for frontend client applications
 * 
 * Usage:
 * import { IUser, IMovie, IAuthResponse } from './interfaces';
 */

// ============================================
// USER INTERFACES
// ============================================

export interface IUser {
  id: number;
  email: string;
  name: string;
  created_at: Date;
  updated_at: Date;
}

export interface ICreateUserRequest {
  email: string;
  password: string;
  name: string;
}

export interface IUpdateUserRequest {
  email?: string;
  name?: string;
}

// ============================================
// MOVIE INTERFACES
// ============================================

export interface IMovie {
  id: number;
  title: string;
  description: string;
  release_date: string;
  director: string;
  rating: number;
  created_at: Date;
  updated_at: Date;
}

export interface ICreateMovieRequest {
  title: string;
  description: string;
  release_date: string;
  director: string;
  rating?: number;
}

export interface IUpdateMovieRequest {
  title?: string;
  description?: string;
  release_date?: string;
  director?: string;
  rating?: number;
}

// ============================================
// AUTHENTICATION INTERFACES
// ============================================

export interface ILoginRequest {
  email: string;
  password: string;
}

export interface IRegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface IAuthResponse {
  access_token: string;
  user: {
    id: number;
    email: string;
    name: string;
  };
}

export interface IJwtPayload {
  sub: number;
  email: string;
  iat?: number;
  exp?: number;
}

// ============================================
// API RESPONSE WRAPPERS
// ============================================

export interface IApiResponse<T> {
  statusCode: number;
  message: string;
  data?: T;
  timestamp: string;
  path?: string;
}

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

export interface IErrorResponse {
  statusCode: number;
  message: string | string[];
  error: string;
  timestamp: string;
  path?: string;
}

// ============================================
// HTTP CLIENT SERVICE INTERFACE
// ============================================

export interface IHttpClient {
  get<T>(url: string): Promise<T>;
  post<T>(url: string, data: any): Promise<T>;
  put<T>(url: string, data: any): Promise<T>;
  patch<T>(url: string, data: any): Promise<T>;
  delete<T>(url: string): Promise<T>;
}

// ============================================
// AUTH SERVICE INTERFACE
// ============================================

export interface IAuthService {
  login(credentials: ILoginRequest): Promise<IAuthResponse>;
  register(data: IRegisterRequest): Promise<IUser>;
  logout(): void;
  getToken(): string | null;
  setToken(token: string): void;
  isAuthenticated(): boolean;
}

// ============================================
// USER SERVICE INTERFACE
// ============================================

export interface IUserService {
  getAll(): Promise<IUser[]>;
  getById(id: number): Promise<IUser>;
  create(data: ICreateUserRequest): Promise<IUser>;
  update(id: number, data: IUpdateUserRequest): Promise<IUser>;
  delete(id: number): Promise<void>;
}

// ============================================
// MOVIE SERVICE INTERFACE
// ============================================

export interface IMovieService {
  getAll(): Promise<IMovie[]>;
  getById(id: number): Promise<IMovie>;
  create(data: ICreateMovieRequest): Promise<IMovie>;
  update(id: number, data: IUpdateMovieRequest): Promise<IMovie>;
  delete(id: number): Promise<void>;
}
