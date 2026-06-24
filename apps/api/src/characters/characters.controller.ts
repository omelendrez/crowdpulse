import { Controller, Get, Param, Query } from '@nestjs/common';
import { CharactersService } from './characters.service';

@Controller('characters')
export class CharactersController {
  constructor(private readonly service: CharactersService) {}

  @Get()
  findAll(@Query('locale') locale: string = 'en') {
    return this.service.findAll(locale);
  }

  @Get(':slug')
  findOne(
    @Param('slug') slug: string,
    @Query('locale') locale: string = 'en',
  ) {
    return this.service.findBySlug(slug, locale);
  }
}
