import { Provider } from './provider.entity';
export declare class Payout {
    id: string;
    provider: Provider;
    providerId: string;
    amountCents: number;
    currency: string;
    stripePayoutId: string | null;
    status: 'pending' | 'paid' | 'failed';
    createdAt: Date;
}
