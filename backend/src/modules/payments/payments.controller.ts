import { Controller, Param, Post } from '@nestjs/common';
import { IsUUID } from 'class-validator';
import { PaymentsService } from './payments.service';

class IdParamDto {
  @IsUUID()
  id!: string;
}

@Controller('payments')
export class PaymentsController {
  constructor(private readonly payments: PaymentsService) {}

  @Post(':id/intent')
  createIntent(@Param() params: IdParamDto) {
    return this.payments.createIntent(params.id);
  }

  @Post(':id/capture')
  capture(@Param() params: IdParamDto) {
    return this.payments.capture(params.id);
  }

  @Post(':id/refund')
  refund(@Param() params: IdParamDto) {
    return this.payments.refund(params.id);
  }
}