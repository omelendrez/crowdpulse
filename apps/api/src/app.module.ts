import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { RedisModule } from './redis/redis.module';
import { CharactersModule } from './characters/characters.module';
import { ReactionsModule } from './reactions/reactions.module';
import { RankingsModule } from './rankings/rankings.module';
import { RealtimeModule } from './realtime/realtime.module';
import { HealthController } from './health.controller';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    RedisModule,
    CharactersModule,
    ReactionsModule,
    RankingsModule,
    RealtimeModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
