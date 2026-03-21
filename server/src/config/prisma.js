const { PrismaClient } = require('@prisma/client');

class PrismaService {
  constructor() {
    if (!PrismaService.instance) {
      this.prisma = new PrismaClient({
        log: ['error', 'warn'],
      });

      PrismaService.instance = this;
    }

    return PrismaService.instance;
  }

  getClient() {
    return this.prisma;
  }
}


const prismaService = new PrismaService();
module.exports = prismaService.getClient();