import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking } from '../../entities/booking.entity';
import Stripe from 'stripe';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class PaymentsService {
  private stripe: Stripe;

  constructor(
    private readonly config: ConfigService,
    @InjectRepository(Booking) private readonly bookings: Repository<Booking>,
  ) {
    this.stripe = new Stripe(this.config.get<string>('STRIPE_SECRET_KEY') ?? '', {
      apiVersion: '2025-07-30.basil',
    });
  }

  async createIntent(bookingId: string) {
    const booking = await this.bookings.findOne({ where: { id: bookingId } });
    if (!booking) throw new NotFoundException('Booking not found');

    const intent = await this.stripe.paymentIntents.create({
      amount: booking.priceQuoteCents,
      currency: booking.currency.toLowerCase(),
      capture_method: 'manual',
      metadata: { bookingId: booking.id },
    });

    await this.bookings.update({ id: booking.id }, { paymentIntentId: intent.id });
    return { clientSecret: intent.client_secret, paymentIntentId: intent.id };
  }

  async capture(bookingId: string) {
    const booking = await this.bookings.findOne({ where: { id: bookingId } });
    if (!booking || !booking.paymentIntentId) throw new NotFoundException('PaymentIntent not found');
    const intent = await this.stripe.paymentIntents.capture(booking.paymentIntentId);
    return intent;
  }

  async refund(bookingId: string) {
    const booking = await this.bookings.findOne({ where: { id: bookingId } });
    if (!booking || !booking.paymentIntentId) throw new NotFoundException('PaymentIntent not found');

    // Prefer refund by payment_intent when supported
    try {
      return await this.stripe.refunds.create({ payment_intent: booking.paymentIntentId });
    } catch {
      // Fallback: fetch charges and refund first charge
      const paymentIntent = await this.stripe.paymentIntents.retrieve(booking.paymentIntentId, {
        expand: ['latest_charge'],
      });
      // @ts-ignore - latest_charge may be an object with id
      const chargeId: string | undefined = (paymentIntent as any).latest_charge?.id;
      if (!chargeId) throw new NotFoundException('Charge not found');
      return this.stripe.refunds.create({ charge: chargeId });
    }
  }
}