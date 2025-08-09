import { Repository } from 'typeorm';
import { Booking } from '../../entities/booking.entity';
import Stripe from 'stripe';
import { ConfigService } from '@nestjs/config';
export declare class PaymentsService {
    private readonly config;
    private readonly bookings;
    private stripe;
    constructor(config: ConfigService, bookings: Repository<Booking>);
    createIntent(bookingId: string): Promise<{
        clientSecret: string | null;
        paymentIntentId: string;
    }>;
    capture(bookingId: string): Promise<Stripe.Response<Stripe.PaymentIntent>>;
    refund(bookingId: string): Promise<Stripe.Response<Stripe.Refund>>;
}
