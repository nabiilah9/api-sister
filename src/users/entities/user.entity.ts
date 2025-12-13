import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToMany, JoinTable } from 'typeorm';
import { Exclude } from 'class-transformer';
import { Movie } from '../../movies/entities/movie.entity';

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    email: string;

    @Column()
    @Exclude() // Don't return password in response
    password: string;

    @Column()
    name: string;

    @Column({ default: false })
    isAdmin: boolean;

    @ManyToMany(() => Movie, { eager: false, cascade: false })
    @JoinTable({
        name: 'user_favorites',
        joinColumn: { name: 'user_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'movie_id', referencedColumnName: 'id' },
    })
    favorites: Movie[];

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;
}
