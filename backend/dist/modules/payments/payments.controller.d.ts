import { PaymentsService } from './payments.service';
declare class IdParamDto {
    id: string;
}
export declare class PaymentsController {
    private readonly payments;
    constructor(payments: PaymentsService);
    createIntent(params: IdParamDto): Promise<{
        clientSecret: string | null;
        paymentIntentId: string;
    }>;
    capture(params: IdParamDto): Promise<import("stripe").Stripe.Response<import("stripe").Stripe.PaymentIntent>>;
    refund(params: IdParamDto): Promise<import("stripe").Stripe.Response<import("stripe").Stripe.Refund>>;
}
export {};
