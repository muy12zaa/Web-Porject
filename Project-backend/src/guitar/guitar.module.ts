import { Module } from '@nestjs/common';
import { GuitarController } from './guitar.controller';
import { GuitarService } from './guitar.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Guitar } from './guitar.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Guitar])],
    controllers: [GuitarController],
    providers: [GuitarService]
})
export class GuitarModule { }
