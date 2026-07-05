import { RequestPriority } from '../enums/request-priority.enum';
import { RequestStatus } from '../enums/request-status.enum';
import { DomainError } from '../errors/domain-error';
import { canTransitionStatus } from '../policies/request-workflow.policy';
import { calculateSlaDueAt } from '../policies/sla.policy';

export enum WorkflowAction {
  CREATED = 'CREATED',
  QUALIFIED = 'QUALIFIED',
  STATUS_CHANGED = 'STATUS_CHANGED',
}

export interface WorkflowEvent {
  readonly action: WorkflowAction;
  readonly from?: RequestStatus;
  readonly to: RequestStatus;
  readonly actor: string;
  readonly note?: string;
  readonly occurredAt: Date;
}

export interface CreateClientRequestInput {
  readonly id: string;
  readonly clientName: string;
  readonly company: string;
  readonly contactEmail: string;
  readonly summary: string;
  readonly businessGoal: string;
  readonly priority: RequestPriority;
  readonly budgetRange?: string;
  readonly expectedLaunchDate?: Date;
}

export interface QualifyClientRequestInput {
  readonly owner: string;
  readonly discoveryNotes: string;
  readonly estimatedValue?: number;
}

export interface ChangeStatusInput {
  readonly nextStatus: RequestStatus;
  readonly reason: string;
  readonly actor: string;
}

export interface ClientRequestSnapshot {
  readonly id: string;
  readonly clientName: string;
  readonly company: string;
  readonly contactEmail: string;
  readonly summary: string;
  readonly businessGoal: string;
  readonly priority: RequestPriority;
  readonly status: RequestStatus;
  readonly budgetRange?: string;
  readonly expectedLaunchDate?: Date;
  readonly owner?: string;
  readonly discoveryNotes?: string;
  readonly estimatedValue?: number;
  readonly createdAt: Date;
  readonly updatedAt: Date;
  readonly slaDueAt: Date;
  readonly timeline: WorkflowEvent[];
}

type Mutable<T> = {
  -readonly [Property in keyof T]: T[Property];
};

type ClientRequestProps = Mutable<Omit<ClientRequestSnapshot, 'slaDueAt'>>;

export class ClientRequest {
  private constructor(private readonly props: ClientRequestProps) {}

  static create(input: CreateClientRequestInput): ClientRequest {
    const now = new Date();
    const request = new ClientRequest({
      id: input.id,
      clientName: input.clientName,
      company: input.company,
      contactEmail: input.contactEmail,
      summary: input.summary,
      businessGoal: input.businessGoal,
      priority: input.priority,
      budgetRange: input.budgetRange,
      expectedLaunchDate: cloneDate(input.expectedLaunchDate),
      status: RequestStatus.NEW,
      createdAt: now,
      updatedAt: now,
      timeline: [],
    });

    request.recordEvent({
      action: WorkflowAction.CREATED,
      to: RequestStatus.NEW,
      actor: input.contactEmail,
      note: 'Request captured from client intake.',
    });

    return request;
  }

  qualify(input: QualifyClientRequestInput): void {
    if (![RequestStatus.NEW, RequestStatus.WAITING_CUSTOMER].includes(this.props.status)) {
      throw new DomainError(
        'REQUEST_CANNOT_BE_QUALIFIED',
        `Request cannot be qualified from status ${this.props.status}.`,
        { currentStatus: this.props.status },
      );
    }

    const previousStatus = this.props.status;
    this.props.owner = input.owner;
    this.props.discoveryNotes = input.discoveryNotes;
    this.props.estimatedValue = input.estimatedValue;
    this.props.status = RequestStatus.QUALIFIED;

    this.recordEvent({
      action: WorkflowAction.QUALIFIED,
      from: previousStatus,
      to: RequestStatus.QUALIFIED,
      actor: input.owner,
      note: input.discoveryNotes,
    });
  }

  changeStatus(input: ChangeStatusInput): void {
    const currentStatus = this.props.status;

    if (currentStatus === input.nextStatus) {
      throw new DomainError(
        'REQUEST_STATUS_UNCHANGED',
        `Request is already in status ${currentStatus}.`,
        { currentStatus, nextStatus: input.nextStatus },
      );
    }

    if (!canTransitionStatus(currentStatus, input.nextStatus)) {
      throw new DomainError(
        'INVALID_REQUEST_STATUS_TRANSITION',
        `Request cannot move from ${currentStatus} to ${input.nextStatus}.`,
        { currentStatus, nextStatus: input.nextStatus },
      );
    }

    this.props.status = input.nextStatus;
    this.recordEvent({
      action: WorkflowAction.STATUS_CHANGED,
      from: currentStatus,
      to: input.nextStatus,
      actor: input.actor,
      note: input.reason,
    });
  }

  getSnapshot(): ClientRequestSnapshot {
    return {
      ...this.props,
      expectedLaunchDate: cloneDate(this.props.expectedLaunchDate),
      createdAt: cloneRequiredDate(this.props.createdAt),
      updatedAt: cloneRequiredDate(this.props.updatedAt),
      slaDueAt: calculateSlaDueAt(this.props.createdAt, this.props.priority),
      timeline: this.props.timeline.map(cloneWorkflowEvent),
    };
  }

  private recordEvent(event: Omit<WorkflowEvent, 'occurredAt'>): void {
    const now = new Date();
    this.props.timeline.push({
      ...event,
      occurredAt: now,
    });
    this.props.updatedAt = now;
  }
}

function cloneDate(date?: Date): Date | undefined {
  return date ? new Date(date) : undefined;
}

function cloneRequiredDate(date: Date): Date {
  return new Date(date);
}

function cloneWorkflowEvent(event: WorkflowEvent): WorkflowEvent {
  return {
    ...event,
    occurredAt: cloneDate(event.occurredAt) ?? new Date(),
  };
}
