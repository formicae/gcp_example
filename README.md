# gcp_example

A minimal Express.js app used as a sample workload for Google Cloud Platform
(App Engine standard environment), including a health-check endpoint used
for readiness/liveness checks.

## Requirements

- Node.js >= 18

## Setup

```bash
npm install
```

## Run locally

```bash
npm start
```

The server listens on `PORT` (defaults to `3000`).

## Routes

| Method | Path            | Description                          |
|--------|-----------------|---------------------------------------|
| GET    | `/`             | Renders the home page                 |
| GET    | `/health_check` | Returns `200 health check success!`   |
| GET    | `/users`        | Sample users route                    |

## Tests

```bash
npm test
```

## Deploy to Google App Engine

```bash
gcloud app deploy
```

`app.yaml` configures the Node.js 18 standard runtime and wires App
Engine's readiness/liveness checks to `/health_check`.
