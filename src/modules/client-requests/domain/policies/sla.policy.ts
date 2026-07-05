import { RequestPriority } from '../enums/request-priority.enum';

const SLA_HOURS_BY_PRIORITY: Record<RequestPriority, number> = {
  [RequestPriority.CRITICAL]: 4,
  [RequestPriority.HIGH]: 24,
  [RequestPriority.MEDIUM]: 72,
  [RequestPriority.LOW]: 120,
};

export function calculateSlaDueAt(createdAt: Date, priority: RequestPriority): Date {
  const dueAt = new Date(createdAt);
  dueAt.setHours(dueAt.getHours() + SLA_HOURS_BY_PRIORITY[priority]);
  return dueAt;
}
