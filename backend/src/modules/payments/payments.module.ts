import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from '../../entities/booking.entity';
import { PaymentsService } from './payments.service';
import { PaymentsController } from './payments.controller';

@Module({
  imports: [ConfigModule, TypeOrmModule.forFeature([Booking])],
  providers: [PaymentsService],
  controllers: [PaymentsController],
})
export class PaymentsModule {}