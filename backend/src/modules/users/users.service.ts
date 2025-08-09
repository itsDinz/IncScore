import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../../entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly repo: Repository<User>,
  ) {}

  findByEmail(email: string) {
    return this.repo.findOne({ where: { email } });
  }

  async createUser(params: {
    name: string;
    email: string;
    passwordHash: string | null;
    role?: 'consumer' | 'provider' | 'admin';
  }) {
    const user = this.repo.create({
      name: params.name,
      email: params.email,
      passwordHash: params.passwordHash,
      role: params.role ?? 'consumer',
      status: 'active',
    });
    return this.repo.save(user);
  }
}