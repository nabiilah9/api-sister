# Movie Management API

API untuk manajemen film dengan fitur CRUD, autentikasi (Login/Register), dan dokumentasi Swagger.

## Tech Stack

- **Framework**: NestJS
- **Database**: SQLite (TypeORM)
- **Authentication**: JWT (JSON Web Token)
- **Documentation**: Swagger UI

## Instalasi

### 1. Clone Repository

```bash
git clone https://github.com/AchmadLutfi196/api-sister.git
cd api-sister
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Konfigurasi Environment

Salin file `.env.example` ke `.env`:

```bash
cp .env.example .env
```

Edit file `.env` sesuai kebutuhan:

```env
JWT_SECRET=supersecretkey123
```

> **Note**: Untuk database SQLite, tidak perlu konfigurasi tambahan. File `movie.db` akan dibuat otomatis saat server dijalankan.

### 4. Jalankan Server

```bash
# Development mode (dengan hot-reload)
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

Server akan berjalan di `http://localhost:3000`

## Dokumentasi API (Swagger)

Akses dokumentasi API di: **http://localhost:3000/api**

## Endpoints

### Authentication

| Method | Endpoint         | Description          |
|--------|------------------|----------------------|
| POST   | `/auth/register` | Register user baru   |
| POST   | `/auth/login`    | Login dan dapat JWT  |

### Movies (Protected - Butuh JWT)

| Method | Endpoint      | Description           |
|--------|---------------|-----------------------|
| GET    | `/movies`     | List semua film       |
| GET    | `/movies/:id` | Detail satu film      |
| POST   | `/movies`     | Tambah film baru      |
| PATCH  | `/movies/:id` | Update film           |
| DELETE | `/movies/:id` | Hapus film            |

## Cara Penggunaan

### 1. Register User

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "password123", "name": "John Doe"}'
```

### 2. Login

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "password123"}'
```

Response:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 3. Create Movie (dengan Token)

```bash
curl -X POST http://localhost:3000/movies \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "title": "Inception",
    "description": "A mind-bending thriller",
    "release_date": "2010-07-16",
    "director": "Christopher Nolan",
    "rating": 8.8
  }'
```

## Scripts

| Command              | Description                        |
|----------------------|------------------------------------|
| `npm run start`      | Start server                       |
| `npm run start:dev`  | Start dengan hot-reload            |
| `npm run start:prod` | Start production mode              |
| `npm run build`      | Build project                      |
| `npm run lint`       | Lint code                          |
| `npm run test`       | Run tests                          |

## Struktur Project

```
src/
├── auth/                 # Authentication module
│   ├── dto/
│   ├── auth.controller.ts
│   ├── auth.module.ts
│   ├── auth.service.ts
│   ├── jwt.strategy.ts
│   └── jwt-auth.guard.ts
├── movies/               # Movies module
│   ├── dto/
│   ├── entities/
│   ├── movies.controller.ts
│   ├── movies.module.ts
│   └── movies.service.ts
├── users/                # Users module
│   ├── dto/
│   ├── entities/
│   ├── users.controller.ts
│   ├── users.module.ts
│   └── users.service.ts
├── app.module.ts
└── main.ts
```

## License

MIT
