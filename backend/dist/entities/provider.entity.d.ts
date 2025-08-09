import { User } from './user.entity';
import { Service } from './service.entity';
export declare class Provider {
    id: string;
    user: User;
    userId: string;
    kycStatus: 'pending' | 'verified' | 'rejected';
    bio: string | null;
    avgRating: number;
    reviewCount: number;
    coverageRadiusKm: number;
    location: string | null;
    createdAt: Date;
    updatedAt: Date;
    services: Service[];
}
