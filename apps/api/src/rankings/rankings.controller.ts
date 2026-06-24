import { Controller, Get, Query } from '@nestjs/common';
import { RankingsService } from './rankings.service';

@Controller('rankings')
export class RankingsController {
  constructor(private readonly service: RankingsService) {}

  @Get('heroes')
  heroes(
    @Query('window') window: 'daily' | 'weekly' | 'allTime' = 'daily',
    @Query('locale') locale: string = 'en',
    @Query('limit') limit: string = '10',
  ) {
    return this.service.getRankings('hero', window, locale, parseInt(limit, 10));
  }

  @Get('villains')
  villains(
    @Query('window') window: 'daily' | 'weekly' | 'allTime' = 'daily',
    @Query('locale') locale: string = 'en',
    @Query('limit') limit: string = '10',
  ) {
    return this.service.getRankings('villain', window, locale, parseInt(limit, 10));
  }
}
