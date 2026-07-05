import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RequestPriority } from '../../../domain/enums/request-priority.enum';
import { RequestStatus } from '../../../domain/enums/request-status.enum';
import { WorkflowAction } from '../../../domain/entities/client-request.entity';

export class WorkflowEventResponse {
  @ApiProperty({ enum: WorkflowAction, example: WorkflowAction.STATUS_CHANGED })
  action!: WorkflowAction;

  @ApiPropertyOptional({ enum: RequestStatus, example: RequestStatus.QUALIFIED })
  from?: RequestStatus;

  @ApiProperty({ enum: RequestStatus, example: RequestStatus.IN_PROGRESS })
  to!: RequestStatus;

  @ApiProperty({ example: 'Nina Tran' })
  actor!: string;

  @ApiPropertyOptional({ example: 'Discovery completed and delivery squad assigned.' })
  note?: string;

  @ApiProperty({ example: '2026-07-05T09:30:00.000Z' })
  occurredAt!: string;
}

export class ClientRequestResponse {
  @ApiProperty({ example: '39b8631f-4208-4af6-8a9f-4ad6cb5e81a4' })
  id!: string;

  @ApiProperty({ example: 'Linh Nguyen' })
  clientName!: string;

  @ApiProperty({ example: 'Northwind Retail' })
  company!: string;

  @ApiProperty({ example: 'linh@northwind.example' })
  contactEmail!: string;

  @ApiProperty({ example: 'Launch a B2B ordering portal' })
  summary!: string;

  @ApiProperty({ example: 'Reduce manual order handling by 40%' })
  businessGoal!: string;

  @ApiProperty({ enum: RequestPriority, example: RequestPriority.HIGH })
  priority!: RequestPriority;

  @ApiProperty({ enum: RequestStatus, example: RequestStatus.IN_PROGRESS })
  status!: RequestStatus;

  @ApiPropertyOptional({ example: 'USD 25k-50k' })
  budgetRange?: string;

  @ApiPropertyOptional({ example: '2026-09-30T00:00:00.000Z' })
  expectedLaunchDate?: string;

  @ApiPropertyOptional({ example: 'Nina Tran' })
  owner?: string;

  @ApiPropertyOptional({
    example: 'Client needs role-based order approval, ERP sync, and phased rollout.',
  })
  discoveryNotes?: string;

  @ApiPropertyOptional({ example: 42000 })
  estimatedValue?: number;

  @ApiProperty({ example: '2026-07-05T09:00:00.000Z' })
  createdAt!: string;

  @ApiProperty({ example: '2026-07-05T09:30:00.000Z' })
  updatedAt!: string;

  @ApiProperty({ example: '2026-07-06T09:00:00.000Z' })
  slaDueAt!: string;

  @ApiProperty({ type: [WorkflowEventResponse] })
  timeline!: WorkflowEventResponse[];
}
