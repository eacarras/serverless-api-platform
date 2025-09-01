# serverless-api-platform

Minimal **Serverless Framework** API on AWS (Node.js 18) with DynamoDB.

## Features
- HTTP API (API Gateway v2) with `/users` (create/list)
- DynamoDB PAY_PER_REQUEST table
- Local development with `serverless-offline`
- Simple CI deploy script (add AWS creds as secrets)

## Quickstart
```bash
npm i
npm run build
npx serverless offline
# POST http://localhost:3000/users  { "name": "Andrea" }
# GET  http://localhost:3000/users
```

## Deploy
```bash
npm run build
npx serverless deploy
```

Set AWS credentials in your environment or define them in your CI.

---

## Vision & Objective
This is a pragmatic **serverless API template** to bootstrap production‑minded services on AWS quickly.
It aims to provide a clean baseline for **HTTP APIs, persistence, CI/CD, and cost‑efficient operations**.

## High‑Level Architecture
```
Client -> API Gateway (HTTP API) -> Lambda handlers -> (DynamoDB | other services)
                                  -> Observability (logs/metrics/traces via OTel/CloudWatch)
CI/CD (GitHub Actions) -> Serverless deploy -> Stages (dev/staging/prod)
```

## Roadmap
- [x] HTTP API with `POST /users`, `GET /users`
- [x] Local development with `serverless-offline`
- [x] CI deploy workflow
- [ ] Switch mocks to **DynamoDB** SDK (docClient) with IaC table
- [ ] **Auth** (JWT authorizer or Cognito) + RBAC claims
- [ ] **Idempotency** for POST (deterministic keys)
- [ ] **Pagination** (cursor pattern)
- [ ] **Observability** (OpenTelemetry traces to collector or X-Ray)
- [ ] **WAF / throttling** and safe defaults
- [ ] **Integration tests** (jest + localstack/testcontainers)
- [ ] **Cost guardrails** and alarms (Budgets/CloudWatch)
- [ ] Stages & parameters (dev/staging/prod) with safe deploys

## Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md). Use the issue templates to propose features or report bugs.
# serverless-api-platform
