import { Module } from '@nestjs/common';
import { AdvertiserService } from './advertiser.service';
import { AdvertiserController } from './advertiser.controller';

@Module({
  controllers: [AdvertiserController],
  providers: [AdvertiserService],
  exports: [AdvertiserService],
})
export class AdvertiserModule {}
