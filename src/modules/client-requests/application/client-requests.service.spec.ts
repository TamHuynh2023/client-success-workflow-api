import { ClientRequestsService } from './client-requests.service';
import { ClientRequestRepository } from './ports/client-request.repository';
import { RequestPriority } from '../domain/enums/request-priority.enum';
import { RequestStatus } from '../domain/enums/request-status.enum';
import { InMemoryClientRequestRepository } from '../infrastructure/persistence/in-memory-client-request.repository';

describe('ClientRequestsService', () => {
  let repository: ClientRequestRepository;
  let service: ClientRequestsService;

  beforeEach(() => {
    repository = new InMemoryClientRequestRepository();
    service = new ClientRequestsService(repository);
  });

  it('runs the happy path from capture to in progress', async () => {
    const created = await service.create({
      clientName: 'Linh Nguyen',
      company: 'Northwind Retail',
      contactEmail: 'linh@northwind.example',
      summary: 'Launch a B2B ordering portal',
      businessGoal: 'Reduce manual order handling by 40%',
      priority: RequestPriority.HIGH,
    });

    const qualified = await service.qualify(created.id, {
      owner: 'Nina Tran',
      discoveryNotes: 'Scope is clear and team is ready to estimate.',
      estimatedValue: 42000,
    });

    const inProgress = await service.changeStatus(created.id, {
      nextStatus: RequestStatus.IN_PROGRESS,
      reason: 'Delivery squad assigned.',
      actor: 'Nina Tran',
    });

    expect(qualified.status).toBe(RequestStatus.QUALIFIED);
    expect(inProgress.status).toBe(RequestStatus.IN_PROGRESS);
    expect(inProgress.timeline).toHaveLength(3);
  });

  it('filters requests by priority', async () => {
    await service.create({
      clientName: 'Linh Nguyen',
      company: 'Northwind Retail',
      contactEmail: 'linh@northwind.example',
      summary: 'Launch a B2B ordering portal',
      businessGoal: 'Reduce manual order handling by 40%',
      priority: RequestPriority.HIGH,
    });
    await service.create({
      clientName: 'An Pham',
      company: 'Contoso Services',
      contactEmail: 'an@contoso.example',
      summary: 'Improve support ticket visibility',
      businessGoal: 'Reduce escalations through better reporting',
      priority: RequestPriority.MEDIUM,
    });

    const highPriority = await service.list({ priority: RequestPriority.HIGH });

    expect(highPriority).toHaveLength(1);
    expect(highPriority[0].company).toBe('Northwind Retail');
  });
});
