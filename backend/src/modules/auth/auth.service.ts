import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
  ) {}

  async register(params: { name: string; email: string; password: string }) {
    const existing = await this.users.findByEmail(params.email);
    if (existing) {
      throw new UnauthorizedException('Email already registered');
    }
    const hash = params.password ? await bcrypt.hash(params.password, 10) : null;
    const user = await this.users.createUser({
      name: params.name,
      email: params.email,
      passwordHash: hash,
    });
    const token = await this.jwt.signAsync({ sub: user.id, role: user.role });
    return { token, user };
  }

  async login(params: { email: string; password: string }) {
    const user = await this.users.findByEmail(params.email);
    if (!user || !user.passwordHash) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const ok = await bcrypt.compare(params.password, user.passwordHash);
    if (!ok) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const token = await this.jwt.signAsync({ sub: user.id, role: user.role });
    return { token, user };
  }
}