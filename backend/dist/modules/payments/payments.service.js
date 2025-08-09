"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const booking_entity_1 = require("../../entities/booking.entity");
const stripe_1 = __importDefault(require("stripe"));
const config_1 = require("@nestjs/config");
let PaymentsService = class PaymentsService {
    config;
    bookings;
    stripe;
    constructor(config, bookings) {
        this.config = config;
        this.bookings = bookings;
        this.stripe = new stripe_1.default(this.config.get('STRIPE_SECRET_KEY') ?? '', {
            apiVersion: '2025-07-30.basil',
        });
    }
    async createIntent(bookingId) {
        const booking = await this.bookings.findOne({ where: { id: bookingId } });
        if (!booking)
            throw new common_1.NotFoundException('Booking not found');
        const intent = await this.stripe.paymentIntents.create({
            amount: booking.priceQuoteCents,
            currency: booking.currency.toLowerCase(),
            capture_method: 'manual',
            metadata: { bookingId: booking.id },
        });
        await this.bookings.update({ id: booking.id }, { paymentIntentId: intent.id });
        return { clientSecret: intent.client_secret, paymentIntentId: intent.id };
    }
    async capture(bookingId) {
        const booking = await this.bookings.findOne({ where: { id: bookingId } });
        if (!booking || !booking.paymentIntentId)
            throw new common_1.NotFoundException('PaymentIntent not found');
        const intent = await this.stripe.paymentIntents.capture(booking.paymentIntentId);
        return intent;
    }
    async refund(bookingId) {
        const booking = await this.bookings.findOne({ where: { id: bookingId } });
        if (!booking || !booking.paymentIntentId)
            throw new common_1.NotFoundException('PaymentIntent not found');
        try {
            return await this.stripe.refunds.create({ payment_intent: booking.paymentIntentId });
        }
        catch {
            const paymentIntent = await this.stripe.paymentIntents.retrieve(booking.paymentIntentId, {
                expand: ['latest_charge'],
            });
            const chargeId = paymentIntent.latest_charge?.id;
            if (!chargeId)
                throw new common_1.NotFoundException('Charge not found');
            return this.stripe.refunds.create({ charge: chargeId });
        }
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, typeorm_1.InjectRepository)(booking_entity_1.Booking)),
    __metadata("design:paramtypes", [config_1.ConfigService,
        typeorm_2.Repository])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map