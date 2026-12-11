import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, Max, Min } from 'class-validator';
import { EQUIPMENT_STATUSES, EQUIPMENT_TYPES } from '../equipments.data.js';
import type { EquipmentStatus, EquipmentType } from '../equipments.data.js';

export class QueryEquipmentDto {
  @IsOptional()
  @IsIn(EQUIPMENT_TYPES)
  type?: EquipmentType;

  @IsOptional()
  @IsIn(EQUIPMENT_STATUSES)
  status?: EquipmentStatus;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number;
}