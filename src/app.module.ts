import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatController } from './User/Cat.controller';
import { CatService } from './User/Cat.service';
import { PrismaService } from './User/Prisma.Service';

@Module({
  imports: [],
  controllers: [AppController, CatController],
  providers: [AppService, CatService, PrismaService]
})
export class AppModule {}
