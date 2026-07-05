import { RequestStatus } from '../enums/request-status.enum';

export const ALLOWED_STATUS_TRANSITIONS: Record<RequestStatus, RequestStatus[]> = {
  [RequestStatus.NEW]: [
    RequestStatus.QUALIFIED,
    RequestStatus.WAITING_CUSTOMER,
    RequestStatus.CANCELLED,
  ],
  [RequestStatus.QUALIFIED]: [
    RequestStatus.IN_PROGRESS,
    RequestStatus.WAITING_CUSTOMER,
    RequestStatus.CANCELLED,
  ],
  [RequestStatus.WAITING_CUSTOMER]: [
    RequestStatus.QUALIFIED,
    RequestStatus.IN_PROGRESS,
    RequestStatus.CANCELLED,
  ],
  [RequestStatus.IN_PROGRESS]: [
    RequestStatus.DELIVERED,
    RequestStatus.WAITING_CUSTOMER,
    RequestStatus.CANCELLED,
  ],
  [RequestStatus.DELIVERED]: [RequestStatus.CLOSED, RequestStatus.IN_PROGRESS],
  [RequestStatus.CLOSED]: [],
  [RequestStatus.CANCELLED]: [],
};

export function canTransitionStatus(from: RequestStatus, to: RequestStatus): boolean {
  return ALLOWED_STATUS_TRANSITIONS[from].includes(to);
}
