import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { MoviesModule } from './movies/movies.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    // UBAH BAGIAN INI DARI SQLITE KE MARIADB
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'sqlite', // Ubah dari 'sqlite' ke 'mariadb'
        
        // Mengambil settingan dari file .env
        // host: configService.get<string>('DB_HOST') || '10.232.62.200',
        // port: configService.get<number>('DB_PORT') || 3306,
        // username: configService.get<string>('DB_USERNAME') || 'root',
        // password: configService.get<string>('DB_PASSWORD') || 'root',
        // database: configService.get<string>('DB_NAME') || 'movies_db',
        database: 'movies_db',
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: true, // Tetap true agar tabel dibuat otomatis
      }),
      inject: [ConfigService],
    }),
    AuthModule,
    UsersModule,
    MoviesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }