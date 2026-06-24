import { Controller, Post, Body, Req } from '@nestjs/common';
import { ReactionsService } from './reactions.service';
import { CreateReactionDto } from './dto/create-reaction.dto';
import type { Request } from 'express';

@Controller('reactions')
export class ReactionsController {
  constructor(private readonly service: ReactionsService) {}

  @Post()
  create(@Body() dto: CreateReactionDto, @Req() req: Request) {
    const ip =
      (req.headers['x-forwarded-for'] as string)?.split(',')[0].trim() ??
      req.socket.remoteAddress ??
      'unknown';
    return this.service.create(dto, ip);
  }
}
