import { Module } from '@nestjs/common';
import { ReactionsController } from './reactions.controller';
import { ReactionsService } from './reactions.service';
import { RealtimeModule } from '../realtime/realtime.module';
import { ArenaFlipService } from '../characters/arena-flip.service';

@Module({
  imports: [RealtimeModule],
  controllers: [ReactionsController],
  providers: [ReactionsService, ArenaFlipService],
})
export class ReactionsModule {}
