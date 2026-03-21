const { PrismaClient } = require('@prisma/client');

class PrismaService {
  constructor() {
    if (!PrismaService.instance) {
      this.prisma = new PrismaClient({
        log: [
          { emit: 'event', level: 'query' },
          { emit: 'stdout', level: 'error' },
          { emit: 'stdout', level: 'warn' },
          { emit: 'stdout', level: 'info' },
        ]
      });
      this.prisma.$on('query', (e) => {
        console.log('Query: ' + e.query);
        console.log('Params: ' + e.params);
        console.log('Duration: ' + e.duration + 'ms');

        PrismaService.instance = this;
      });
    }

    return PrismaService.instance;
  }

  getClient() {
    return this.prisma;
  }
}


const prismaService = new PrismaService();
module.exports = prismaService.getClient();