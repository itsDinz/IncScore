import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Booking } from './booking.entity';
import { User } from './user.entity';

@Entity()
export class Review {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => Booking)
  @JoinColumn({ name: 'bookingId' })
  booking!: Booking;
  @Column({ type: 'uuid' })
  bookingId!: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'raterUserId' })
  rater!: User;
  @Column({ type: 'uuid' })
  raterUserId!: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'rateeUserId' })
  ratee!: User;
  @Column({ type: 'uuid' })
  rateeUserId!: string;

  @Column({ type: 'int' })
  rating!: number;

  @Column({ type: 'text', nullable: true })
  comment!: string | null;

  @CreateDateColumn()
  createdAt!: Date;
}