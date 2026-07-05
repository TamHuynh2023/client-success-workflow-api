import { ClientRequest } from './client-request.entity';
import { RequestPriority } from '../enums/request-priority.enum';
import { RequestStatus } from '../enums/request-status.enum';

describe('ClientRequest entity', () => {
  it('starts a new request with timeline and SLA', () => {
    const request = ClientRequest.create({
      id: '13deec40-9a8b-4a7e-a8f2-2d29ec36bf0f',
      clientName: 'Linh Nguyen',
      company: 'Northwind Retail',
      contactEmail: 'linh@northwind.example',
      summary: 'Launch a B2B ordering portal',
      businessGoal: 'Reduce manual order handling by 40%',
      priority: RequestPriority.HIGH,
    });

    const snapshot = request.getSnapshot();

    expect(snapshot.status).toBe(RequestStatus.NEW);
    expect(snapshot.timeline).toHaveLength(1);
    expect(snapshot.slaDueAt.getTime()).toBeGreaterThan(snapshot.createdAt.getTime());
  });

  it('blocks invalid transitions', () => {
    const request = ClientRequest.create({
      id: '13deec40-9a8b-4a7e-a8f2-2d29ec36bf0f',
      clientName: 'Linh Nguyen',
      company: 'Northwind Retail',
      contactEmail: 'linh@northwind.example',
      summary: 'Launch a B2B ordering portal',
      businessGoal: 'Reduce manual order handling by 40%',
      priority: RequestPriority.HIGH,
    });

    expect(() =>
      request.changeStatus({
        nextStatus: RequestStatus.CLOSED,
        reason: 'Trying to close before delivery.',
        actor: 'Nina Tran',
      }),
    ).toThrow('Request cannot move from NEW to CLOSED.');
  });

  it('qualifies a request and records the owner', () => {
    const request = ClientRequest.create({
      id: '13deec40-9a8b-4a7e-a8f2-2d29ec36bf0f',
      clientName: 'Linh Nguyen',
      company: 'Northwind Retail',
      contactEmail: 'linh@northwind.example',
      summary: 'Launch a B2B ordering portal',
      businessGoal: 'Reduce manual order handling by 40%',
      priority: RequestPriority.HIGH,
    });

    request.qualify({
      owner: 'Nina Tran',
      discoveryNotes: 'Scope is clear and team is ready to estimate.',
      estimatedValue: 42000,
    });

    const snapshot = request.getSnapshot();

    expect(snapshot.status).toBe(RequestStatus.QUALIFIED);
    expect(snapshot.owner).toBe('Nina Tran');
    expect(snapshot.timeline).toHaveLength(2);
  });
});
