import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
import { Movie } from './entities/movie.entity';
import { User } from '../users/entities/user.entity';
import { IMovieResponse } from '../interfaces';

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movie)
    private moviesRepository: Repository<Movie>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) { }

  async create(createMovieDto: CreateMovieDto): Promise<IMovieResponse> {
    const movie = this.moviesRepository.create(createMovieDto);
    return this.moviesRepository.save(movie) as Promise<IMovieResponse>;
  }

  async findAll(): Promise<IMovieResponse[]> {
    return this.moviesRepository.find() as Promise<IMovieResponse[]>;
  }

  async findOne(id: number): Promise<IMovieResponse> {
    const movie = await this.moviesRepository.findOneBy({ id });
    if (!movie) {
      throw new NotFoundException(`Movie with ID ${id} not found`);
    }
    return movie as IMovieResponse;
  }

  async update(id: number, updateMovieDto: UpdateMovieDto): Promise<IMovieResponse> {
    const result = await this.moviesRepository.update(id, updateMovieDto);
    if (result.affected === 0) {
      throw new NotFoundException(`Movie with ID ${id} not found`);
    }
    return this.findOne(id);
  }

  async remove(id: number) {
    const result = await this.moviesRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Movie with ID ${id} not found`);
    }
    return { deleted: true };
  }

  async addFavorite(userId: number, movieId: number): Promise<void> {
    const user = await this.usersRepository.findOne({
      where: { id: userId },
      relations: ['favorites'],
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    const movie = await this.moviesRepository.findOneBy({ id: movieId });
    if (!movie) {
      throw new NotFoundException(`Movie with ID ${movieId} not found`);
    }

    // Check if already favorited
    if (user.favorites.some(m => m.id === movieId)) {
      throw new BadRequestException('Movie already favorited');
    }

    user.favorites.push(movie);
    await this.usersRepository.save(user);
  }

  async removeFavorite(userId: number, movieId: number): Promise<void> {
    const user = await this.usersRepository.findOne({
      where: { id: userId },
      relations: ['favorites'],
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    user.favorites = user.favorites.filter(m => m.id !== movieId);
    await this.usersRepository.save(user);
  }

  async getUserFavorites(userId: number): Promise<IMovieResponse[]> {
    const user = await this.usersRepository.findOne({
      where: { id: userId },
      relations: ['favorites'],
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    return user.favorites as IMovieResponse[];
  }

  async isFavorited(userId: number, movieId: number): Promise<boolean> {
    const user = await this.usersRepository.findOne({
      where: { id: userId },
      relations: ['favorites'],
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    return user.favorites.some(m => m.id === movieId);
  }
}

