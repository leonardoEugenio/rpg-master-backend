import { Module } from '@nestjs/common';

import { ApiModule } from './api/api.modules';

import { PrismaModule } from './database/prisma.module';

@Module({
  imports: [PrismaModule, ApiModule],
})
export class AppModule {}
