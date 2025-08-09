import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Provider } from './provider.entity';

@Entity()
export class Payout {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => Provider)
  @JoinColumn({ name: 'providerId' })
  provider!: Provider;
  @Column({ type: 'uuid' })
  providerId!: string;

  @Column({ type: 'int' })
  amountCents!: number;

  @Column({ type: 'varchar', length: 8, default: 'USD' })
  currency!: string;

  @Column({ type: 'varchar', length: 128, nullable: true })
  stripePayoutId!: string | null;

  @Column({ type: 'varchar', length: 16, default: 'pending' })
  status!: 'pending' | 'paid' | 'failed';

  @CreateDateColumn()
  createdAt!: Date;
}