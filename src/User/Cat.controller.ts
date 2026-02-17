import { Controller, Delete, Get, Param } from '@nestjs/common';
import { Body, Post } from '@nestjs/common';
import { CatService } from './Cat.service';
import type { CreateCatDto } from './Cat.service';


@Controller("cats")
export class CatController {
  constructor(private readonly catService: CatService) {}

  @Post()
  async create(@Body() createCatDto: CreateCatDto) {
     await this.catService.create(createCatDto);
    return { message: "Cat created successfully" };
  }

  @Get(":id")
  async findOne(@Param("id") id: string) {
    return await this.catService.findOne(id);

  }

  @Delete(":id")
  async remove(@Param("id") id: string) {
    await this.catService.remove(id);
    return { message: "Cat removed successfully" };
  }
}
