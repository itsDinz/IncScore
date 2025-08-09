import { OnGatewayConnection } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Repository } from 'typeorm';
import { Message } from '../../entities/message.entity';
export declare class ChatGateway implements OnGatewayConnection {
    private readonly messages;
    server: Server;
    constructor(messages: Repository<Message>);
    handleConnection(client: Socket): void;
    onMessage(client: Socket, payload: {
        bookingId: string;
        senderUserId: string;
        text?: string;
        mediaUrl?: string;
    }): Promise<Message>;
}
