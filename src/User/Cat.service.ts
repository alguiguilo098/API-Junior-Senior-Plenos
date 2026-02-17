import { Injectable } from "@nestjs/common";
import { PrismaService } from "./Prisma.Service";
export interface CreateCatDto {
  id: string;
  name: string;
  age: number;
  breed: string;
}

@Injectable()
export class CatService {

    constructor(private readonly prisma_client: PrismaService) {}

    async create(createCatDto: CreateCatDto) {
        await this.prisma_client.cat.create({
            data: createCatDto
        });
    }

    async findOne(id: string) {
        return await this.prisma_client.cat.findUnique({
            where: { id }
        }); 
    }

    async remove(id: string) {
        await this.prisma_client.cat.delete({
            where: { id }
        });
    }

}