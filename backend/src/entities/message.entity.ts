import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Booking } from './booking.entity';
import { User } from './user.entity';

@Entity()
export class Message {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => Booking)
  @JoinColumn({ name: 'bookingId' })
  booking!: Booking;
  @Column({ type: 'uuid' })
  bookingId!: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'senderUserId' })
  sender!: User;
  @Column({ type: 'uuid' })
  senderUserId!: string;

  @Column({ type: 'text', nullable: true })
  text!: string | null;

  @Column({ type: 'text', nullable: true })
  mediaUrl!: string | null;

  @CreateDateColumn()
  createdAt!: Date;
}