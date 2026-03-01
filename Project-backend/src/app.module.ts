import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
//import { BooksModule } from './books/books.module'; 
import { GuitarModule } from './guitar/guitar.module';
import { UserModule } from './user/user.module';


@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST ?? 'localhost',
      port: parseInt(process.env.DB_PORT ?? '3306', 10),
      username: process.env.DB_USERNAME ?? 'root',
      password: process.env.DB_PASSWORD ?? '12345678',
      database: process.env.DB_NAME ?? 'guitar_shop',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],

      synchronize: false,
    }),
    GuitarModule,
    UserModule,
    
    //BooksModule,
  ], 
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }

