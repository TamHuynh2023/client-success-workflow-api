import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsString, MaxLength, MinLength } from 'class-validator';
import { RequestStatus } from '../../../domain/enums/request-status.enum';

export class ChangeClientRequestStatusDto {
  @ApiProperty({ enum: RequestStatus, example: RequestStatus.IN_PROGRESS })
  @IsEnum(RequestStatus)
  nextStatus!: RequestStatus;

  @ApiProperty({ example: 'Discovery completed and delivery squad assigned.' })
  @IsString()
  @MinLength(5)
  @MaxLength(500)
  reason!: string;

  @ApiProperty({ example: 'Nina Tran' })
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  actor!: string;
}
