import { Provider } from './provider.entity';
export type UserRole = 'consumer' | 'provider' | 'admin';
export declare class User {
    id: string;
    name: string;
    email: string | null;
    passwordHash: string | null;
    phone: string | null;
    role: UserRole;
    photoUrl: string | null;
    status: 'active' | 'suspended' | 'deleted';
    createdAt: Date;
    updatedAt: Date;
    providers: Provider[];
}
