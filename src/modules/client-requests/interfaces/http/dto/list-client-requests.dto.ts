import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';
import { RequestPriority } from '../../../domain/enums/request-priority.enum';
import { RequestStatus } from '../../../domain/enums/request-status.enum';

export class ListClientRequestsDto {
  @ApiPropertyOptional({ enum: RequestStatus })
  @IsOptional()
  @IsEnum(RequestStatus)
  status?: RequestStatus;

  @ApiPropertyOptional({ enum: RequestPriority })
  @IsOptional()
  @IsEnum(RequestPriority)
  priority?: RequestPriority;

  @ApiPropertyOptional({ example: 'Nina Tran' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  owner?: string;
}
