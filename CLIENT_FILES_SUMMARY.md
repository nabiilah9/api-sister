# API Sister - Client Interfaces & Implementation

## 📁 File Structure

```
src/
├── interfaces/
│   ├── index.ts                    # Main export file
│   ├── user.interface.ts           # User interfaces (backend)
│   ├── movie.interface.ts          # Movie interfaces (backend)
│   ├── auth.interface.ts           # Auth interfaces (backend)
│   └── api-response.interface.ts   # API response wrappers
│
├── client.interfaces.ts            # ⭐ CLIENT INTERFACES (gunakan ini!)
├── client-example.ts               # ⭐ EXAMPLE IMPLEMENTATION
│
└── [Controllers & Services...]
```

## 📦 Files untuk Client

### 1. **client.interfaces.ts** 
**Lokasi:** `src/client.interfaces.ts`

File ini berisi semua TypeScript interfaces yang dibutuhkan frontend:

#### User Interfaces
```typescript
interface IUser {
  id: number;
  email: string;
  name: string;
  created_at: Date;
  updated_at: Date;
}

interface ICreateUserRequest {
  email: string;
  password: string;
  name: string;
}

interface IUpdateUserRequest {
  email?: string;
  name?: string;
}
```

#### Movie Interfaces
```typescript
interface IMovie {
  id: number;
  title: string;
  description: string;
  release_date: string;
  director: string;
  rating: number;
  created_at: Date;
  updated_at: Date;
}

interface ICreateMovieRequest {
  title: string;
  description: string;
  release_date: string;
  director: string;
  rating?: number;
}

interface IUpdateMovieRequest {
  title?: string;
  description?: string;
  release_date?: string;
  director?: string;
  rating?: number;
}
```

#### Authentication Interfaces
```typescript
interface ILoginRequest {
  email: string;
  password: string;
}

interface IRegisterRequest {
  email: string;
  password: string;
  name: string;
}

interface IAuthResponse {
  access_token: string;
  user: {
    id: number;
    email: string;
    name: string;
  };
}
```

#### Service Interfaces
```typescript
interface IAuthService {
  login(credentials: ILoginRequest): Promise<IAuthResponse>;
  register(data: IRegisterRequest): Promise<IUser>;
  logout(): void;
  getToken(): string | null;
  setToken(token: string): void;
  isAuthenticated(): boolean;
}

interface IUserService {
  getAll(): Promise<IUser[]>;
  getById(id: number): Promise<IUser>;
  create(data: ICreateUserRequest): Promise<IUser>;
  update(id: number, data: IUpdateUserRequest): Promise<IUser>;
  delete(id: number): Promise<void>;
}

interface IMovieService {
  getAll(): Promise<IMovie[]>;
  getById(id: number): Promise<IMovie>;
  create(data: ICreateMovieRequest): Promise<IMovie>;
  update(id: number, data: IUpdateMovieRequest): Promise<IMovie>;
  delete(id: number): Promise<void>;
}
```

### 2. **client-example.ts**
**Lokasi:** `src/client-example.ts`

Contoh implementasi lengkap untuk semua services:
- `HttpClient` - HTTP client dengan automatic token injection
- `AuthService` - Authentication & token management
- `UserService` - User CRUD operations
- `MovieService` - Movie CRUD operations

## 🚀 How to Use

### Copy ke Project Client Anda

```bash
# Copy file interfaces
cp src/client.interfaces.ts your-client/src/services/

# Copy contoh implementasi (optional)
cp src/client-example.ts your-client/src/services/
```

### Import di Component Anda

```typescript
import { 
  IUser, 
  IMovie, 
  IAuthResponse,
  IAuthService, 
  IUserService, 
  IMovieService 
} from './services/client.interfaces';

import { 
  AuthService, 
  UserService, 
  MovieService 
} from './services/client-example';
```

### React Example

```typescript
import React, { useEffect, useState } from 'react';
import { MovieService } from './services/client-example';
import { IMovie } from './services/client.interfaces';

const movieService = new MovieService();

export function MovieList() {
  const [movies, setMovies] = useState<IMovie[]>([]);

  useEffect(() => {
    movieService.getAll().then(setMovies);
  }, []);

  return (
    <ul>
      {movies.map(movie => (
        <li key={movie.id}>{movie.title}</li>
      ))}
    </ul>
  );
}
```

### Vue 3 Example

```vue
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { MovieService } from './services/client-example';
import { IMovie } from './services/client.interfaces';

const movieService = new MovieService();
const movies = ref<IMovie[]>([]);

onMounted(async () => {
  movies.value = await movieService.getAll();
});
</script>

<template>
  <ul>
    <li v-for="movie in movies" :key="movie.id">
      {{ movie.title }}
    </li>
  </ul>
</template>
```

### Angular Example

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IMovie, IMovieService } from './interfaces/client.interfaces';

@Injectable({
  providedIn: 'root'
})
export class MovieService implements IMovieService {
  constructor(private http: HttpClient) {}

  getAll(): Promise<IMovie[]> {
    return this.http.get<IMovie[]>('/movies').toPromise();
  }

  // ... implement other methods
}
```

## 📚 API Endpoints

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| POST | `/auth/login` | ❌ | User login |
| POST | `/auth/register` | ❌ | User registration |
| GET | `/users` | ❌ | Get all users |
| POST | `/users` | ❌ | Create user |
| GET | `/users/:id` | ❌ | Get user by ID |
| PATCH | `/users/:id` | ❌ | Update user |
| DELETE | `/users/:id` | ❌ | Delete user |
| GET | `/movies` | ✅ | Get all movies |
| POST | `/movies` | ✅ | Create movie |
| GET | `/movies/:id` | ✅ | Get movie by ID |
| PATCH | `/movies/:id` | ✅ | Update movie |
| DELETE | `/movies/:id` | ✅ | Delete movie |

## 📖 Documentation

Lihat `CLIENT_INTEGRATION_GUIDE.md` untuk:
- Quick start guide
- Detailed examples untuk setiap framework
- Error handling
- Testing strategies
- Environment configuration

## ✅ Benefits

- ✨ Full TypeScript support dengan autocomplete
- 🔒 Type-safe API calls
- 📖 Self-documenting code
- 🧪 Easy to test & mock
- 🔄 Framework agnostic (React, Vue, Angular, dll)
- 📱 Works with both web & mobile (React Native)

## 🔗 Related Files

- `src/interfaces/` - Backend server interfaces
- `src/users/dto/` - User DTOs dengan @ApiProperty decorators
- `src/movies/dto/` - Movie DTOs dengan @ApiProperty decorators
- `src/auth/dto/` - Auth DTOs dengan @ApiProperty decorators

## 📝 Notes

- Token disimpan di `localStorage` dengan key `auth_token`
- Setiap request otomatis include token di Authorization header
- API base URL default adalah `http://localhost:3000`
- Bisa customize API_BASE_URL di `client-example.ts`

---

**Happy Coding! 🎉**
