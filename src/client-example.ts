/**
 * Example Client Implementation for API Sister
 * 
 * This file shows how to use the interfaces in your frontend application
 */

import {
  IAuthService,
  IUserService,
  IMovieService,
  ILoginRequest,
  IRegisterRequest,
  ICreateUserRequest,
  IUpdateUserRequest,
  ICreateMovieRequest,
  IUpdateMovieRequest,
  IUser,
  IMovie,
  IAuthResponse,
} from './client.interfaces';

// Base URL for your API
const API_BASE_URL = 'http://localhost:3000';
const TOKEN_KEY = 'auth_token';

/**
 * Simple HTTP Client
 */
class HttpClient {
  private getHeaders() {
    const token = localStorage.getItem(TOKEN_KEY);
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  }

  async get<T>(url: string): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      headers: this.getHeaders(),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  }

  async post<T>(url: string, data: any): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  }

  async patch<T>(url: string, data: any): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      method: 'PATCH',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  }

  async delete<T>(url: string): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  }
}

/**
 * Authentication Service Implementation
 */
export class AuthService implements IAuthService {
  private http = new HttpClient();

  async login(credentials: ILoginRequest): Promise<IAuthResponse> {
    const response = await this.http.post<IAuthResponse>('/auth/login', credentials);
    this.setToken(response.access_token);
    return response;
  }

  async register(data: IRegisterRequest): Promise<IUser> {
    return this.http.post<IUser>('/auth/register', data);
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  setToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}

/**
 * User Service Implementation
 */
export class UserService implements IUserService {
  private http = new HttpClient();

  async getAll(): Promise<IUser[]> {
    return this.http.get<IUser[]>('/users');
  }

  async getById(id: number): Promise<IUser> {
    return this.http.get<IUser>(`/users/${id}`);
  }

  async create(data: ICreateUserRequest): Promise<IUser> {
    return this.http.post<IUser>('/users', data);
  }

  async update(id: number, data: IUpdateUserRequest): Promise<IUser> {
    return this.http.patch<IUser>(`/users/${id}`, data);
  }

  async delete(id: number): Promise<void> {
    await this.http.delete(`/users/${id}`);
  }
}

/**
 * Movie Service Implementation
 */
export class MovieService implements IMovieService {
  private http = new HttpClient();

  async getAll(): Promise<IMovie[]> {
    return this.http.get<IMovie[]>('/movies');
  }

  async getById(id: number): Promise<IMovie> {
    return this.http.get<IMovie>(`/movies/${id}`);
  }

  async create(data: ICreateMovieRequest): Promise<IMovie> {
    return this.http.post<IMovie>('/movies', data);
  }

  async update(id: number, data: IUpdateMovieRequest): Promise<IMovie> {
    return this.http.patch<IMovie>(`/movies/${id}`, data);
  }

  async delete(id: number): Promise<void> {
    await this.http.delete(`/movies/${id}`);
  }
}

/**
 * Example Usage in React Component
 */
/*
import React, { useEffect, useState } from 'react';
import { AuthService, MovieService } from './services';
import { IMovie } from './client.interfaces';

const authService = new AuthService();
const movieService = new MovieService();

function App() {
  const [movies, setMovies] = useState<IMovie[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Check if user is authenticated
    if (!authService.isAuthenticated()) {
      // Redirect to login
      return;
    }

    // Fetch movies
    loadMovies();
  }, []);

  const loadMovies = async () => {
    try {
      setIsLoading(true);
      const data = await movieService.getAll();
      setMovies(data);
    } catch (error) {
      console.error('Failed to load movies:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h1>Movies</h1>
      {isLoading ? <p>Loading...</p> : null}
      <ul>
        {movies.map(movie => (
          <li key={movie.id}>
            <h3>{movie.title}</h3>
            <p>{movie.description}</p>
            <p>Director: {movie.director}</p>
            <p>Rating: {movie.rating}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
*/
