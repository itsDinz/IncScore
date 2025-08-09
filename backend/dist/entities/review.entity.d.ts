import { Booking } from './booking.entity';
import { User } from './user.entity';
export declare class Review {
    id: string;
    booking: Booking;
    bookingId: string;
    rater: User;
    raterUserId: string;
    ratee: User;
    rateeUserId: string;
    rating: number;
    comment: string | null;
    createdAt: Date;
}
