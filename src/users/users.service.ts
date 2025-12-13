import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { IUserResponse } from '../interfaces';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) { }

  async create(createUserDto: CreateUserDto): Promise<IUserResponse> {
    const userData = {
      ...createUserDto,
      isAdmin: createUserDto.isAdmin ?? false, // Default to false if not provided
    };
    const user = this.usersRepository.create(userData);
    return this.usersRepository.save(user) as Promise<IUserResponse>;
  }

  async findAll(): Promise<IUserResponse[]> {
    return this.usersRepository.find() as Promise<IUserResponse[]>;
  }

  async findOne(id: number): Promise<IUserResponse | null> {
    return this.usersRepository.findOneBy({ id }) as Promise<IUserResponse | null>;
  }

  findByEmail(email: string) {
    return this.usersRepository.findOneBy({ email });
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return this.usersRepository.update(id, updateUserDto);
  }

  remove(id: number) {
    return this.usersRepository.delete(id);
  }
}
