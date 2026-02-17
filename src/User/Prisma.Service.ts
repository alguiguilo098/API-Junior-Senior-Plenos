import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor() {

    super({
      adapter: new PrismaPg({
        connectionString: "postgresql://postgres:password@localhost:5434/chatdb",
      }),
    });
  }
}
