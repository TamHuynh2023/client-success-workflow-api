import { ClientRequest } from '../../domain/entities/client-request.entity';
import { RequestPriority } from '../../domain/enums/request-priority.enum';
import { RequestStatus } from '../../domain/enums/request-status.enum';

export const CLIENT_REQUEST_REPOSITORY = Symbol('CLIENT_REQUEST_REPOSITORY');

export interface ClientRequestFilters {
  readonly status?: RequestStatus;
  readonly priority?: RequestPriority;
  readonly owner?: string;
}

export interface ClientRequestRepository {
  save(request: ClientRequest): Promise<void>;
  findById(id: string): Promise<ClientRequest | undefined>;
  findMany(filters?: ClientRequestFilters): Promise<ClientRequest[]>;
}
