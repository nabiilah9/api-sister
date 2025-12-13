import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { MoviesService } from './movies.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
import { MovieResponseDto } from './dto/movie-response.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AdminOnlyGuard } from '../auth/admin-only.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { IMovieResponse } from '../interfaces';

interface JwtPayload {
  sub: number;
  email: string;
  isAdmin: boolean;
}

@ApiTags('movies')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) { }

  @Post()
  @UseGuards(AdminOnlyGuard)
  @ApiResponse({ status: 201, description: 'Movie created successfully', type: MovieResponseDto })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Only admins can create movies' })
  create(@Body() createMovieDto: CreateMovieDto): Promise<IMovieResponse> {
    return this.moviesService.create(createMovieDto);
  }

  @Get('favorites/list')
  @ApiResponse({ status: 200, description: 'List of user favorite movies', type: [MovieResponseDto] })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  getUserFavorites(@CurrentUser() user: JwtPayload): Promise<IMovieResponse[]> {
    return this.moviesService.getUserFavorites(user.sub);
  }

  @Get()
  @ApiResponse({ status: 200, description: 'List of all movies', type: [MovieResponseDto] })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  findAll(): Promise<IMovieResponse[]> {
    return this.moviesService.findAll();
  }

  @Post(':id/favorite')
  @ApiResponse({ status: 201, description: 'Movie added to favorites' })
  @ApiResponse({ status: 400, description: 'Movie already favorited' })
  @ApiResponse({ status: 404, description: 'Movie or user not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  addFavorite(@Param('id') id: string, @CurrentUser() user: JwtPayload): Promise<void> {
    return this.moviesService.addFavorite(user.sub, +id);
  }

  @Delete(':id/favorite')
  @ApiResponse({ status: 200, description: 'Movie removed from favorites' })
  @ApiResponse({ status: 404, description: 'Movie or user not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  removeFavorite(@Param('id') id: string, @CurrentUser() user: JwtPayload): Promise<void> {
    return this.moviesService.removeFavorite(user.sub, +id);
  }

  @Get(':id/is-favorited')
  @ApiResponse({ status: 200, description: 'Check if movie is favorited', schema: { properties: { isFavorited: { type: 'boolean' } } } })
  @ApiResponse({ status: 404, description: 'Movie or user not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async isFavorited(@Param('id') id: string, @CurrentUser() user: JwtPayload): Promise<{ isFavorited: boolean }> {
    const isFavorited = await this.moviesService.isFavorited(user.sub, +id);
    return { isFavorited };
  }

  @Get(':id')
  @ApiResponse({ status: 200, description: 'Movie found', type: MovieResponseDto })
  @ApiResponse({ status: 404, description: 'Movie not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  findOne(@Param('id') id: string): Promise<IMovieResponse> {
    return this.moviesService.findOne(+id);
  }

  @Patch(':id')
  @UseGuards(AdminOnlyGuard)
  @ApiResponse({ status: 200, description: 'Movie updated successfully', type: MovieResponseDto })
  @ApiResponse({ status: 404, description: 'Movie not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Only admins can update movies' })
  update(@Param('id') id: string, @Body() updateMovieDto: UpdateMovieDto): Promise<IMovieResponse> {
    return this.moviesService.update(+id, updateMovieDto);
  }

  @Delete(':id')
  @UseGuards(AdminOnlyGuard)
  @ApiResponse({ status: 200, description: 'Movie deleted successfully' })
  @ApiResponse({ status: 404, description: 'Movie not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Only admins can delete movies' })
  remove(@Param('id') id: string) {
    return this.moviesService.remove(+id);
  }
}

