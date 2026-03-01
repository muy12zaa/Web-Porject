import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>
    ) { }

    // Get all users
    async findAll(): Promise<User[]> {
        return this.userRepository.find();
    }

    // Get one user by id
    async findOne(user_id: number): Promise<User> {
        const user = await this.userRepository.findOneBy({ user_id });
        if (!user) {
            throw new NotFoundException(`User with ID ${user_id} not found`);
        }
        return user;
    }

    // Create new user
    async create(user: User): Promise<User> {
        return this.userRepository.save(user);
    }

    // Update user by id
    async update(user_id: number, userData: Partial<User>): Promise<User> {
        const existingUser = await this.userRepository.findOneBy({ user_id });
        if (!existingUser) {
            throw new NotFoundException(`User with ID ${user_id} not found`);
        }
        await this.userRepository.update(user_id, userData);
        const updatedUser = await this.userRepository.findOneBy({ user_id });
        if (!updatedUser) {
            throw new NotFoundException(`User with ID ${user_id} not found after update`);
        }
        return updatedUser;
    }

    // Delete user by id
    async remove(user_id: number): Promise<void> {
        const existingUser = await this.userRepository.findOneBy({ user_id });
        if (!existingUser) {
            throw new NotFoundException(`User with ID ${user_id} not found`);
        }
        await this.userRepository.delete(user_id);
    }

    // Login
    async login(username: string, password: string): Promise<User | null> {
        const user = await this.userRepository.findOneBy({ 
            username,
            PASSWORD: password
        });
        return user;
    }
} 