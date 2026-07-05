# Client Success Workflow API

A compact NestJS project designed for customer demos. It shows how a team can move from requirement analysis to clean implementation with explicit workflow rules, stable contracts, and testable business logic.

## What this demonstrates

- Clear problem framing: capture, qualify, execute, deliver, and close client requests.
- Clean Architecture boundaries: domain rules are not mixed with HTTP or persistence.
- Workflow thinking: status transitions are explicit and validated by the domain entity.
- Professional API surface: DTO validation, Swagger docs, consistent error responses.
- Replaceable infrastructure: the repository is an in-memory adapter behind a port.

## Quick start

```bash
npm install
npm run start:dev
```

Open:

- API: `http://localhost:3000/api/v1/client-requests`
- Swagger: `http://localhost:3000/docs`
- Health: `http://localhost:3000/api/v1/health`

## Main workflow

```mermaid
flowchart LR
  NEW --> QUALIFIED
  NEW --> WAITING_CUSTOMER
  NEW --> CANCELLED
  QUALIFIED --> IN_PROGRESS
  QUALIFIED --> WAITING_CUSTOMER
  QUALIFIED --> CANCELLED
  WAITING_CUSTOMER --> QUALIFIED
  WAITING_CUSTOMER --> IN_PROGRESS
  WAITING_CUSTOMER --> CANCELLED
  IN_PROGRESS --> DELIVERED
  IN_PROGRESS --> WAITING_CUSTOMER
  IN_PROGRESS --> CANCELLED
  DELIVERED --> CLOSED
  DELIVERED --> IN_PROGRESS
```

## Project layout

```text
src/
  app.module.ts
  main.ts
  common/
    errors/
    filters/
  health/
  modules/
    client-requests/
      application/
      domain/
      infrastructure/
      interfaces/http/
```

## Example request

```bash
curl -X POST http://localhost:3000/api/v1/client-requests \
  -H "Content-Type: application/json" \
  -d '{
    "clientName": "Linh Nguyen",
    "company": "Northwind Retail",
    "contactEmail": "linh@northwind.example",
    "summary": "Launch a B2B ordering portal",
    "businessGoal": "Reduce manual order handling by 40%",
    "priority": "HIGH",
    "budgetRange": "USD 25k-50k",
    "expectedLaunchDate": "2026-09-30"
  }'
```

## Useful commands

```bash
npm run build
npm run lint
npm run test
npm run test:e2e
```

## Design notes

See [docs/analysis-design.md](docs/analysis-design.md) for the reasoning behind boundaries, workflow transitions, and extension points.
