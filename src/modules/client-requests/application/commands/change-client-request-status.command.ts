import { RequestStatus } from '../../domain/enums/request-status.enum';

export interface ChangeClientRequestStatusCommand {
  readonly nextStatus: RequestStatus;
  readonly reason: string;
  readonly actor: string;
}
