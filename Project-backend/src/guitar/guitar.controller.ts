import {Controller,Get,Post,Put,Delete,Param,Body,}from '@nestjs/common';
import { GuitarService } from './guitar.service';
import { Guitar } from './guitar.entity';
@Controller('guitars') 
export class GuitarController {
    constructor(private readonly guitarService: GuitarService) { }

    //ติดต่อ Frontend โดยสร้าง Rest API และ Endpoint(URL)
    //read all
    @Get() 
    
    indAll(): Promise<Guitar[]> {
        return this.guitarService.findAll();
    }
    
    @Get(':id') // GET /books/:id - Get one 
    
    indOne(@Param('id') id: string): Promise<Guitar> {
           return this.guitarService.findOne(Number(id));
    }
    
    @Post() // POST /books - Create 
    create(@Body() guitar: Guitar): Promise<Guitar> {
        return this.guitarService.create(guitar);
    }
    @Put(':id') // PUT /books/:id - Update 
    update(@Param('id') id: string, @Body() guitar: Guitar): Promise<Guitar> {
        return this.guitarService.update(parseInt(id), guitar);
    }
    //Delete existing record
    @Delete(':id') // DELETE /books/:id - Delete 
    remove(@Param('id') id: string): Promise<void> {
        return this.guitarService.remove(parseInt(id));
    }
}