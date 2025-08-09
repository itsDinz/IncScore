import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { IsDateString, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, Max, Min } from 'class-validator';
import { BookingsService } from './bookings.service';

class CreateBookingDto {
  @IsUUID()
  consumerId!: string;

  @IsUUID()
  providerId!: string;

  @IsUUID()
  serviceId!: string;

  @IsOptional()
  @IsDateString()
  scheduledAt?: string;

  @IsOptional()
  @IsInt()
  @Min(15)
  @Max(480)
  durationMin?: number;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsNumber()
  lat?: number;

  @IsOptional()
  @IsNumber()
  lng?: number;

  @IsInt()
  @Min(0)
  priceQuoteCents!: number;

  @IsOptional()
  @IsString()
  currency?: string;
}

class IdParamDto {
  @IsNotEmpty()
  id!: string;
}

@Controller('bookings')
export class BookingsController {
  constructor(private readonly service: BookingsService) {}

  @Post()
  create(@Body() dto: CreateBookingDto) {
    return this.service.create({
      consumerId: dto.consumerId,
      providerId: dto.providerId,
      serviceId: dto.serviceId,
      scheduledAt: dto.scheduledAt ? new Date(dto.scheduledAt) : null,
      durationMin: dto.durationMin,
      address: dto.address,
      lat: dto.lat,
      lng: dto.lng,
      priceQuoteCents: dto.priceQuoteCents,
      currency: dto.currency,
    });
  }

  @Get(':id')
  findOne(@Param() params: IdParamDto) {
    return this.service.findOne(params.id);
  }

  @Post(':id/accept')
  accept(@Param() params: IdParamDto) {
    return this.service.setStatus(params.id, 'accepted');
  }

  @Post(':id/start')
  start(@Param() params: IdParamDto) {
    return this.service.setStatus(params.id, 'in_progress');
  }

  @Post(':id/complete')
  complete(@Param() params: IdParamDto) {
    return this.service.setStatus(params.id, 'completed');
  }

  @Post(':id/cancel')
  cancel(@Param() params: IdParamDto) {
    return this.service.setStatus(params.id, 'cancelled');
  }
}