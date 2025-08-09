import { Provider } from './provider.entity';
export declare class Service {
    id: string;
    provider: Provider;
    providerId: string;
    category: string;
    title: string;
    description: string | null;
    priceType: 'fixed' | 'hourly';
    basePriceCents: number;
    currency: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
