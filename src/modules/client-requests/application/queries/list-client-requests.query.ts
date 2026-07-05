import { RequestPriority } from '../../domain/enums/request-priority.enum';
import { RequestStatus } from '../../domain/enums/request-status.enum';

export interface ListClientRequestsQuery {
  readonly status?: RequestStatus;
  readonly priority?: RequestPriority;
  readonly owner?: string;
}
