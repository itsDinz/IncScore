import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { User } from './user.entity';
import { Provider } from './provider.entity';
import { Service } from './service.entity';

@Entity()
export class Booking {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => User, { eager: true })
  @JoinColumn({ name: 'consumerId' })
  consumer!: User;
  @Column({ type: 'uuid' })
  consumerId!: string;

  @ManyToOne(() => Provider, { eager: true })
  @JoinColumn({ name: 'providerId' })
  provider!: Provider;
  @Column({ type: 'uuid' })
  providerId!: string;

  @ManyToOne(() => Service, { eager: true })
  @JoinColumn({ name: 'serviceId' })
  service!: Service;
  @Column({ type: 'uuid' })
  serviceId!: string;

  @Column({ type: 'varchar', length: 16, default: 'pending' })
  status!: 'pending' | 'accepted' | 'declined' | 'in_progress' | 'completed' | 'cancelled';

  @Column({ type: 'timestamptz', nullable: true })
  scheduledAt!: Date | null;

  @Column({ type: 'int', default: 60 })
  durationMin!: number;

  @Column({ type: 'text', nullable: true })
  address!: string | null;

  @Index()
  @Column({ type: 'geography', spatialFeatureType: 'Point', srid: 4326, nullable: true })
  location!: string | null;

  @Column({ type: 'int', default: 0 })
  priceQuoteCents!: number;

  @Column({ type: 'varchar', length: 8, default: 'USD' })
  currency!: string;

  @Column({ type: 'varchar', length: 128, nullable: true })
  paymentIntentId!: string | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}