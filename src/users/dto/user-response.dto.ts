import { ApiProperty } from '@nestjs/swagger';

export class UserResponseDto {
    @ApiProperty({ example: 1, description: 'The unique identifier of the user' })
    id: number;

    @ApiProperty({ example: 'user@example.com', description: 'User email' })
    email: string;

    @ApiProperty({ example: 'John Doe', description: 'User name' })
    name: string;

    @ApiProperty({ example: '2025-12-12T00:00:00.000Z', description: 'User creation date' })
    created_at: Date;

    @ApiProperty({ example: '2025-12-12T00:00:00.000Z', description: 'User last update date' })
    updated_at: Date;
}
