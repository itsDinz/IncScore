import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { IsInt, IsOptional, IsString, IsUUID, MaxLength, MinLength } from 'class-validator';
import { ServicesService } from './services.service';

class CreateServiceDto {
  @IsUUID()
  providerId!: string;

  @IsString()
  @MinLength(2)
  @MaxLength(64)
  category!: string;

  @IsString()
  @MinLength(2)
  @MaxLength(160)
  title!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  priceType?: 'fixed' | 'hourly';

  @IsInt()
  basePriceCents!: number;

  @IsOptional()
  @IsString()
  currency?: string;
}

class IdParamDto {
  @IsUUID()
  id!: string;
}

@Controller('providers/:id/services')
export class ServicesController {
  constructor(private readonly service: ServicesService) {}

  @Get()
  list(@Param() params: IdParamDto) {
    return this.service.listByProvider(params.id);
  }

  @Post()
  create(@Body() dto: CreateServiceDto) {
    return this.service.create(dto);
  }
}