import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('guitars')
export class Guitar {
    @PrimaryGeneratedColumn()
    guitar_id: number;

    @Column({ length: 120 })
    name: string;

    @Column({ length: 120})
    brand: string;

    @Column({length: 420})
    description: string;

    @Column('decimal', { precision: 10, scale: 2 })
    price: number;

    @Column('decimal', { precision: 10, scale: 2 })
    stock_quantity: number;

    @Column({length: 420})
    image_url: string;
} 
