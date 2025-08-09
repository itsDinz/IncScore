import { Booking } from './booking.entity';
import { User } from './user.entity';
export declare class Message {
    id: string;
    booking: Booking;
    bookingId: string;
    sender: User;
    senderUserId: string;
    text: string | null;
    mediaUrl: string | null;
    createdAt: Date;
}
