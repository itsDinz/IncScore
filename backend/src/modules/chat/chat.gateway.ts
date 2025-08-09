import { OnGatewayConnection, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message } from '../../entities/message.entity';

@WebSocketGateway({ cors: { origin: '*' } })
export class ChatGateway implements OnGatewayConnection {
  @WebSocketServer() server!: Server;

  constructor(
    @InjectRepository(Message) private readonly messages: Repository<Message>,
  ) {}

  handleConnection(client: Socket) {
    const bookingId = client.handshake.query.bookingId as string | undefined;
    if (bookingId) {
      client.join(`booking:${bookingId}`);
    }
  }

  @SubscribeMessage('message')
  async onMessage(client: Socket, payload: { bookingId: string; senderUserId: string; text?: string; mediaUrl?: string }) {
    const msg = this.messages.create({
      bookingId: payload.bookingId,
      senderUserId: payload.senderUserId,
      text: payload.text ?? null,
      mediaUrl: payload.mediaUrl ?? null,
    });
    await this.messages.save(msg);
    this.server.to(`booking:${payload.bookingId}`).emit('message', msg);
    return msg;
  }
}