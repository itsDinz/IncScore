import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private readonly users;
    private readonly jwt;
    constructor(users: UsersService, jwt: JwtService);
    register(params: {
        name: string;
        email: string;
        password: string;
    }): Promise<{
        token: string;
        user: import("../../entities/user.entity").User;
    }>;
    login(params: {
        email: string;
        password: string;
    }): Promise<{
        token: string;
        user: import("../../entities/user.entity").User;
    }>;
}
