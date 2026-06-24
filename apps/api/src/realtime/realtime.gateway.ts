import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import type {
  ServerToClientEvents,
  ClientToServerEvents,
  ReactionUpdatePayload,
  RankingsUpdatePayload,
  ArenaFlipPayload,
} from '@crowdpulse/realtime';
import { ROOMS } from '@crowdpulse/realtime';

@WebSocketGateway({
  cors: {
    origin: process.env.ALLOWED_ORIGINS?.split(',') ?? ['http://localhost:3001'],
  },
})
export class RealtimeGateway {
  @WebSocketServer()
  server: Server<ClientToServerEvents, ServerToClientEvents>;

  @SubscribeMessage('join:character')
  handleJoin(
    @MessageBody() slug: string,
    @ConnectedSocket() client: Socket,
  ) {
    client.join(ROOMS.character(slug));
  }

  @SubscribeMessage('leave:character')
  handleLeave(
    @MessageBody() slug: string,
    @ConnectedSocket() client: Socket,
  ) {
    client.leave(ROOMS.character(slug));
  }

  emitReactionUpdate(payload: ReactionUpdatePayload) {
    this.server
      .to(ROOMS.character(payload.characterSlug))
      .emit('reaction:update', payload);
  }

  emitRankingsUpdate(payload: RankingsUpdatePayload) {
    this.server.to(ROOMS.rankings).emit('rankings:update', payload);
  }

  emitArenaFlip(payload: ArenaFlipPayload) {
    this.server
      .to(ROOMS.character(payload.characterSlug))
      .emit('arena:flip', payload);
  }
}
