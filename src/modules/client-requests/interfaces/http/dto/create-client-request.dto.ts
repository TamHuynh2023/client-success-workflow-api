import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { RequestPriority } from '../../../domain/enums/request-priority.enum';

export class CreateClientRequestDto {
  @ApiProperty({ example: 'Linh Nguyen' })
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  clientName!: string;

  @ApiProperty({ example: 'Northwind Retail' })
  @IsString()
  @MinLength(2)
  @MaxLength(160)
  company!: string;

  @ApiProperty({ example: 'linh@northwind.example' })
  @IsEmail()
  contactEmail!: string;

  @ApiProperty({ example: 'Launch a B2B ordering portal' })
  @IsString()
  @MinLength(10)
  @MaxLength(240)
  summary!: string;

  @ApiProperty({ example: 'Reduce manual order handling by 40%' })
  @IsString()
  @MinLength(10)
  @MaxLength(500)
  businessGoal!: string;

  @ApiProperty({ enum: RequestPriority, example: RequestPriority.HIGH })
  @IsEnum(RequestPriority)
  priority!: RequestPriority;

  @ApiPropertyOptional({ example: 'USD 25k-50k' })
  @IsOptional()
  @IsString()
  @MaxLength(80)
  budgetRange?: string;

  @ApiPropertyOptional({ example: '2026-09-30' })
  @IsOptional()
  @IsDateString()
  expectedLaunchDate?: string;
}
