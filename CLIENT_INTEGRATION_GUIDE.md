# API Sister - Client Integration Guide

## Overview

Interface dan contoh implementasi untuk mengintegrasikan API Sister ke frontend aplikasi Anda.

## Files Available

### 1. **client.interfaces.ts**
File berisi semua TypeScript interfaces untuk client:
- User interfaces
- Movie interfaces
- Authentication interfaces
- HTTP Client interfaces
- Service interfaces

### 2. **client-example.ts**
Contoh implementasi service lengkap:
- `HttpClient` - Handling HTTP requests dengan authentication
- `AuthService` - Login, register, token management
- `UserService` - CRUD operations untuk users
- `MovieService` - CRUD operations untuk movies

## Quick Start

### 1. Copy Interface ke Project Client Anda

```bash
# Copy file interfaces
cp src/client.interfaces.ts your-client-project/src/services/interfaces.ts
```

### 2. Setup Services

```typescript
import { AuthService, UserService, MovieService } from './services';

const authService = new AuthService();
const userService = new UserService();
const movieService = new MovieService();
```

### 3. Authentication Example

```typescript
// Login
const response = await authService.login({
  email: 'user@example.com',
  password: 'password123',
});

// Token akan otomatis disimpan di localStorage

// Check if authenticated
if (authService.isAuthenticated()) {
  // Redirect ke dashboard
}

// Logout
authService.logout();
```

### 4. User Operations

```typescript
// Get all users
const users = await userService.getAll();

// Get single user
const user = await userService.getById(1);

// Create user
const newUser = await userService.create({
  email: 'newuser@example.com',
  password: 'password123',
  name: 'New User',
});

// Update user
const updated = await userService.update(1, {
  name: 'Updated Name',
});

// Delete user
await userService.delete(1);
```

### 5. Movie Operations

```typescript
// Get all movies
const movies = await movieService.getAll();

// Get single movie
const movie = await movieService.getById(1);

// Create movie
const newMovie = await movieService.create({
  title: 'Inception',
  description: 'A mind-bending thriller',
  release_date: '2010-07-16',
  director: 'Christopher Nolan',
  rating: 8.8,
});

// Update movie
const updated = await movieService.update(1, {
  rating: 9.0,
});

// Delete movie
await movieService.delete(1);
```

## React Integration Example

```typescript
import React, { useEffect, useState } from 'react';
import { AuthService, MovieService } from './services';
import { IMovie, IAuthResponse } from './services/interfaces';

const authService = new AuthService();
const movieService = new MovieService();

export function MovieList() {
  const [movies, setMovies] = useState<IMovie[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    try {
      setLoading(true);
      const data = await movieService.getAll();
      setMovies(data);
    } catch (err) {
      setError('Failed to load movies');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await movieService.delete(id);
      setMovies(movies.filter(m => m.id !== id));
    } catch (err) {
      setError('Failed to delete movie');
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div>
      <h1>Movies</h1>
      <ul>
        {movies.map(movie => (
          <li key={movie.id}>
            <h3>{movie.title}</h3>
            <p>{movie.description}</p>
            <p>Director: {movie.director}</p>
            <p>Rating: {movie.rating}/10</p>
            <button onClick={() => handleDelete(movie.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

## Vue 3 Integration Example

```vue
<template>
  <div>
    <h1>Movies</h1>
    <div v-if="loading">Loading...</div>
    <div v-if="error" class="error">{{ error }}</div>
    <ul>
      <li v-for="movie in movies" :key="movie.id">
        <h3>{{ movie.title }}</h3>
        <p>{{ movie.description }}</p>
        <p>Director: {{ movie.director }}</p>
        <p>Rating: {{ movie.rating }}/10</p>
        <button @click="deleteMovie(movie.id)">Delete</button>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { MovieService } from './services';
import { IMovie } from './services/interfaces';

const movieService = new MovieService();
const movies = ref<IMovie[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);

onMounted(async () => {
  try {
    loading.value = true;
    movies.value = await movieService.getAll();
  } catch (err) {
    error.value = 'Failed to load movies';
  } finally {
    loading.value = false;
  }
});

const deleteMovie = async (id: number) => {
  try {
    await movieService.delete(id);
    movies.value = movies.value.filter(m => m.id !== id);
  } catch (err) {
    error.value = 'Failed to delete movie';
  }
};
</script>
```

## Type Safety Benefits

Dengan menggunakan interfaces ini di TypeScript, Anda mendapat:

✅ **Autocompletion** - IDE autocomplete untuk semua properties
✅ **Type Checking** - Compile-time error detection
✅ **Documentation** - Clear property descriptions
✅ **Consistency** - Consistent data structures across app
✅ **Refactoring** - Safe refactoring dengan type checking

## API Endpoints Reference

### Authentication
- `POST /auth/login` - Login user
- `POST /auth/register` - Register new user

### Users
- `GET /users` - Get all users
- `POST /users` - Create new user
- `GET /users/:id` - Get user by ID
- `PATCH /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Movies (Protected)
- `GET /movies` - Get all movies
- `POST /movies` - Create new movie
- `GET /movies/:id` - Get movie by ID
- `PATCH /movies/:id` - Update movie
- `DELETE /movies/:id` - Delete movie

## Environment Configuration

```typescript
// Customize API_BASE_URL untuk different environments
const config = {
  development: 'http://localhost:3000',
  staging: 'https://api-staging.example.com',
  production: 'https://api.example.com',
};

const API_BASE_URL = config[process.env.NODE_ENV];
```

## Error Handling

```typescript
try {
  const movies = await movieService.getAll();
} catch (error) {
  if (error instanceof Response) {
    const status = error.status;
    if (status === 401) {
      // Unauthorized - redirect to login
      authService.logout();
    } else if (status === 403) {
      // Forbidden
    } else if (status === 404) {
      // Not found
    }
  }
  console.error('API Error:', error);
}
```

## Testing

```typescript
// Mock services untuk testing
class MockMovieService implements IMovieService {
  async getAll(): Promise<IMovie[]> {
    return [
      {
        id: 1,
        title: 'Test Movie',
        description: 'Test',
        release_date: '2025-01-01',
        director: 'Test',
        rating: 5,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ];
  }
  // ... implement other methods
}
```

## Contact & Support

Untuk pertanyaan atau issue dengan interfaces, silakan buka issue di repository.
