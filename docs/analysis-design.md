# Analysis and Design Notes

## Business context

The customer-facing problem is simple: a service team needs a consistent way to capture client requests, qualify them, track execution, and close delivered work. The project intentionally keeps the data store small so the design thinking is visible instead of hidden behind boilerplate.

## Core use cases

1. Capture a client request with business context and priority.
2. Qualify the request with an owner, discovery notes, and estimated value.
3. Move the request through a controlled delivery workflow.
4. List and inspect requests by status, priority, or owner.
5. Return consistent validation and business-rule errors.

## Key design decisions

| Decision | Why it matters |
| --- | --- |
| Domain entity owns workflow transitions | Business rules stay testable and independent from NestJS controllers. |
| Repository is an application port | The persistence adapter can change from memory to PostgreSQL without changing use cases. |
| DTOs are separate from commands | HTTP shape can evolve without leaking transport details into the application layer. |
| Swagger is enabled by default | Customers can inspect and try the API without reading source code. |
| Timeline events are immutable output | The audit trail explains how a request reached its current status. |

## Architecture

```mermaid
flowchart TB
  HTTP[HTTP Controller and DTOs] --> APP[Application Service]
  APP --> DOMAIN[Domain Entity and Policies]
  APP --> PORT[Repository Port]
  PORT --> ADAPTER[In-memory Repository Adapter]
```

## Extension points

- Replace `InMemoryClientRequestRepository` with a Prisma or TypeORM adapter.
- Add authentication guards around the controller without changing domain logic.
- Publish workflow events to a message bus after repository saves.
- Add SLA dashboards from the existing `slaDueAt` field.
- Add role-based transition rules in the domain layer.
