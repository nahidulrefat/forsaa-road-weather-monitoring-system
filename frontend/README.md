# Road Weather Monitoring System — Frontend

## Overview

The frontend provides an interactive road weather monitoring dashboard for winter maintenance decision support in the Forssa region.

It presents current road weather observations, treatment recommendations and historical weather trends through a unified web interface.

## Technology Stack

- Next.js 16.1.6
- React
- TypeScript
- Tailwind CSS
- Recharts
- JWT-based authentication

## Dashboard Features

- Live road weather station monitoring.
- Road and air temperature visualization.
- Road condition and residual salt information.
- Treatment recommendation summaries.
- Priority alerts.
- Weather forecast summaries.
- Historical temperature trends.
- Historical treatment recommendation analysis.
- English and Finnish language options.
- Role-based demo authentication.

## Project Structure

| Directory or File | Responsibility |
|---|---|
| app/ | Application pages and routes |
| components/ | Dashboard and interface components |
| lib/ | API integration and authentication utilities |
| types/ | TypeScript type definitions |
| public/ | Static application assets |
| middleware.ts | Route protection |
| package.json | Project dependencies and scripts |
| .env.example | Environment configuration template |

## Local Installation

Ensure that the backend API is running before starting the frontend.

Install the project dependencies:

```bash
npm ci
```

Create a local environment configuration:

```bash
cp .env.example .env.local
```

Configure the following environment variables:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_WS_URL=ws://localhost:8000
JWT_SECRET=
DEMO_ADMIN_PASSWORD=
DEMO_OPERATOR_PASSWORD=
DEMO_VIEWER_PASSWORD=
```

Generate a unique JWT secret and configure the required local demo passwords.

To generate a random secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Running the Dashboard

```bash
npm run dev -- --hostname 127.0.0.1
```

Open the application:

http://127.0.0.1:3000/login

## Demo Authentication

The following local demonstration accounts are available:

| Role | Email |
|---|---|
| Administrator | admin@example.invalid |
| Operator | operator@example.invalid |
| Viewer | viewer@example.invalid |

Passwords are configured locally in the .env.local file.

## Functional Validation

The dashboard was functionally tested on 30 November 2026.

The test included successful authentication, live road weather visualization and historical data visualization.

## Security

Do not publish passwords, JWT secrets or private environment configuration files.

Variables prefixed with NEXT_PUBLIC_ are exposed to the browser and must not contain confidential credentials.

The application is intended for academic demonstration and requires further security review before production deployment.

## Academic Context

Bachelor's Thesis in Information and Communication Technology

Häme University of Applied Sciences (HAMK), Finland.
