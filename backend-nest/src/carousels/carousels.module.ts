import { Module } from '@nestjs/common';
import { CarouselsController } from './carousels.controller';
import { CarouselsService } from './carousels.service';

@Module({
  controllers: [CarouselsController],
  providers: [CarouselsService],
})
export class CarouselsModule {}
