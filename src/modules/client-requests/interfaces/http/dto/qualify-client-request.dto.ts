import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString, Max, MaxLength, Min, MinLength } from 'class-validator';

export class QualifyClientRequestDto {
  @ApiProperty({ example: 'Nina Tran' })
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  owner!: string;

  @ApiProperty({
    example: 'Client needs role-based order approval, ERP sync, and phased rollout.',
  })
  @IsString()
  @MinLength(10)
  @MaxLength(1000)
  discoveryNotes!: string;

  @ApiPropertyOptional({ example: 42000 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100000000)
  estimatedValue?: number;
}
