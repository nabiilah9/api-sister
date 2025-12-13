import { ApiProperty } from '@nestjs/swagger';

export class MovieResponseDto {
    @ApiProperty({ example: 1, description: 'The unique identifier of the movie' })
    id: number;

    @ApiProperty({ example: 'Inception', description: 'The title of the movie' })
    title: string;

    @ApiProperty({ example: 'A mind-bending thriller', description: 'Description of the movie' })
    description: string;

    @ApiProperty({ example: '2010-07-16', description: 'Release date of the movie' })
    release_date: string;

    @ApiProperty({ example: 'Christopher Nolan', description: 'Director of the movie' })
    director: string;

    @ApiProperty({ example: 8.8, description: 'Rating of the movie (0-10)' })
    rating: number;

    @ApiProperty({ example: '2025-12-12T00:00:00.000Z', description: 'Movie creation date' })
    created_at: Date;

    @ApiProperty({ example: '2025-12-12T00:00:00.000Z', description: 'Movie last update date' })
    updated_at: Date;
}
