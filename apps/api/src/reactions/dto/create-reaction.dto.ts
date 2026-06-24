import { IsString, IsIn, IsInt, Min, Max } from 'class-validator';
import { HERO_REACTIONS, VILLAIN_REACTIONS, type ReactionType } from '@crowdpulse/shared';

const ALL_REACTIONS = [...HERO_REACTIONS, ...VILLAIN_REACTIONS];

export class CreateReactionDto {
  @IsString()
  characterSlug: string;

  @IsIn(ALL_REACTIONS)
  type: ReactionType;

  @IsInt()
  @Min(1)
  @Max(20)
  count: number;
}
