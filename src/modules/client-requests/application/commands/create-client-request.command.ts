import { RequestPriority } from '../../domain/enums/request-priority.enum';

export interface CreateClientRequestCommand {
  readonly clientName: string;
  readonly company: string;
  readonly contactEmail: string;
  readonly summary: string;
  readonly businessGoal: string;
  readonly priority: RequestPriority;
  readonly budgetRange?: string;
  readonly expectedLaunchDate?: string;
}
