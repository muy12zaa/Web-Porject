import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    user_id: number;

    @Column({ length: 120 })
    username: string;

    @Column({ length: 120})
    PASSWORD: string;

    @Column({length: 420})
    email: string;
} 
