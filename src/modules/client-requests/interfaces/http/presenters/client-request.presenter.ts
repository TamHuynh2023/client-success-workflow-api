import {
  ClientRequestSnapshot,
  WorkflowEvent,
} from '../../../domain/entities/client-request.entity';
import {
  ClientRequestResponse,
  WorkflowEventResponse,
} from '../dto/client-request.response';

export class ClientRequestPresenter {
  static toHttp(snapshot: ClientRequestSnapshot): ClientRequestResponse {
    return {
      ...snapshot,
      expectedLaunchDate: snapshot.expectedLaunchDate?.toISOString(),
      createdAt: snapshot.createdAt.toISOString(),
      updatedAt: snapshot.updatedAt.toISOString(),
      slaDueAt: snapshot.slaDueAt.toISOString(),
      timeline: snapshot.timeline.map(toWorkflowEventResponse),
    };
  }
}

function toWorkflowEventResponse(event: WorkflowEvent): WorkflowEventResponse {
  return {
    ...event,
    occurredAt: event.occurredAt.toISOString(),
  };
}
