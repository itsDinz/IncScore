import { Body, Controller, Get, Param, Put } from '@nestjs/common';
import { IsArray, IsOptional, IsString, IsUUID } from 'class-validator';
import { AvailabilityService } from './availability.service';

class SlotDto {
  @IsString()
  startAt!: string;

  @IsString()
  endAt!: string;

  @IsOptional()
  @IsString()
  recurrenceRule?: string;
}

class UpsertBodyDto {
  @IsArray()
  slots!: SlotDto[];
}

class IdParamDto {
  @IsUUID()
  id!: string;
}

@Controller('providers/:id/availability')
export class AvailabilityController {
  constructor(private readonly service: AvailabilityService) {}

  @Get()
  list(@Param() params: IdParamDto) {
    return this.service.list(params.id);
  }

  @Put()
  upsert(@Param() params: IdParamDto, @Body() body: UpsertBodyDto) {
    return this.service.upsert(params.id, body.slots);
  }
}