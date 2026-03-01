import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Guitar } from './guitar.entity';
@Injectable()
export class GuitarService {
    constructor(
        @InjectRepository(Guitar)
        private booksRepository: Repository<Guitar>
    ) { }
    //CRUD operations ติดค่อฐานข้อมูล

    // 1. Read: Get all books 
    async findAll(): Promise<Guitar[]> {
        return this.booksRepository.find();
    }
    // 2. Read: Get one book by id 
    async findOne(guitar_id: number): Promise<Guitar> {
        const Guitar = await this.booksRepository.findOneBy({ guitar_id });
        if (!Guitar) {
            throw new NotFoundException(`Book with ID ${guitar_id} not found`);
        }
        return Guitar;
    }
    // 3 .Create: Add new book 
    async create(guitar: Guitar): Promise<Guitar> {
        return this.booksRepository.save(guitar);
    }
    // 4. Update: Edit book by id 
    async update(guitar_id: number, book: Partial<Guitar>): Promise<Guitar> {
        const existingBook = await this.booksRepository.findOneBy({ guitar_id });
        if (!existingBook) {
            throw new NotFoundException(`Book with ID ${guitar_id} not found`);
        }
        await this.booksRepository.update(guitar_id, book);
        const updatedBook = await this.booksRepository.findOneBy({ guitar_id });
        if (!updatedBook) {
            throw new NotFoundException(`Book with ID ${guitar_id} not found after update`);
        }
        return updatedBook;
    }
    // 5. Delete: Remove book by id 
    async remove(guitar_id: number): Promise<void> {
        const existingBook = await this.booksRepository.findOneBy({ guitar_id });
        if (!existingBook) {
            throw new NotFoundException(`Book with ID ${guitar_id} not found`);
        }
        await this.booksRepository.delete(guitar_id); // Ensure deletion is handled properly 
    }
} 