import { AuthService } from './auth.service';
declare class RegisterDto {
    name: string;
    email: string;
    password: string;
}
declare class LoginDto {
    email: string;
    password: string;
}
export declare class AuthController {
    private readonly auth;
    constructor(auth: AuthService);
    register(dto: RegisterDto): Promise<{
        token: string;
        user: import("../../entities/user.entity").User;
    }>;
    login(dto: LoginDto): Promise<{
        token: string;
        user: import("../../entities/user.entity").User;
    }>;
}
export {};
