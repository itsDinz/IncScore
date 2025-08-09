import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Provider } from './provider.entity';

export type UserRole = 'consumer' | 'provider' | 'admin';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 120 })
  name!: string;

  @Column({ type: 'varchar', length: 160, nullable: true, unique: true })
  email!: string | null;

  @Column({ type: 'varchar', length: 60, nullable: true })
  passwordHash!: string | null;

  @Column({ type: 'varchar', length: 32, nullable: true, unique: true })
  phone!: string | null;

  @Column({ type: 'varchar', length: 12, default: 'consumer' })
  role!: UserRole;

  @Column({ type: 'text', nullable: true })
  photoUrl!: string | null;

  @Column({ type: 'varchar', length: 24, default: 'active' })
  status!: 'active' | 'suspended' | 'deleted';

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @OneToMany(() => Provider, (provider) => provider.user)
  providers!: Provider[];
}