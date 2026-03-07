import { Module } from '@nestjs/common';
import { RootController } from './controllers/root.controler';

@Module({
  controllers: [RootController],
})
export class ApiModule {}
