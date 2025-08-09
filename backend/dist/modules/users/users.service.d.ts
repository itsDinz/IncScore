import { Repository } from 'typeorm';
import { User } from '../../entities/user.entity';
export declare class UsersService {
    private readonly repo;
    constructor(repo: Repository<User>);
    findByEmail(email: string): Promise<User | null>;
    createUser(params: {
        name: string;
        email: string;
        passwordHash: string | null;
        role?: 'consumer' | 'provider' | 'admin';
    }): Promise<User>;
}
