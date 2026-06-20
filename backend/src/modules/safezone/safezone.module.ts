import { Module } from '@nestjs/common';
import { SafeZoneService } from './safezone.service';
import { SafeZoneController } from './safezone.controller';

@Module({
  controllers: [SafeZoneController],
  providers: [SafeZoneService],
  exports: [SafeZoneService],
})
export class SafeZoneModule {}
