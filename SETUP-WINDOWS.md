# Installation and User Guide — Windows 11

## 1. Prerequisites

Install the following software:

- Git for Windows
- Docker Desktop with WSL 2 support
- Node.js compatible with Next.js 16
- A modern web browser

The local functional test used Node.js 24.15.0 and npm 11.12.1.

An active internet connection is required to retrieve weather observations and forecasts.

## 2. Obtain the Source Code

Open Git Bash and execute:

```bash
git clone https://github.com/nahidulrefat/forsaa-road-weather-monitoring-system.git
cd forsaa-road-weather-monitoring-system
```

Repository access is required if the repository is private.

## 3. Configure the Backend

Start Docker Desktop.

From the project directory:

```bash
cd backend
cp .env.example .env
notepad .env
```

Configure a strong local database password and save the file.

## 4. Start the Backend

```bash
docker compose up --build -d db api collector
```

Verify the running services:

```bash
docker compose ps
```

Check the backend health endpoint:

http://localhost:8000/health

Access the interactive API documentation:

http://localhost:8000/docs

Inspect data collection logs:

```bash
docker compose logs --tail=40 collector
```

## 5. Configure the Frontend

Open a second Git Bash terminal in the project directory.

```bash
cd frontend
npm ci
cp .env.example .env.local
notepad .env.local
```

Use the following local configuration:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_WS_URL=ws://localhost:8000
JWT_SECRET=
DEMO_ADMIN_PASSWORD=
DEMO_OPERATOR_PASSWORD=
DEMO_VIEWER_PASSWORD=
```

Generate a random JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the generated value into JWT_SECRET.

Set a strong local password for DEMO_ADMIN_PASSWORD.

Leave unused demo account passwords empty.

Save the environment configuration.

## 6. Start the Frontend

```bash
npm run dev -- --hostname 127.0.0.1
```

Open:

http://127.0.0.1:3000/login

Sign in using:

- Email: admin@example.invalid
- Password: The locally configured DEMO_ADMIN_PASSWORD

## 7. Using the Dashboard

The Live tab displays current road weather observations and treatment recommendations.

The History tab displays available historical temperature trends and recommendation statistics.

Historical charts depend on the amount of data collected in the local database.

## 8. Verify Database Collection

From the backend directory:

```bash
docker compose exec db psql -U postgres -d road_weather -c "SELECT COUNT(*) FROM weather_readings;"
```

Check linked treatment recommendations:

```bash
docker compose exec db psql -U postgres -d road_weather -c "SELECT COUNT(*) FROM treatment_recommendations WHERE weather_reading_id IS NOT NULL;"
```

## 9. Validation Dataset

The exported functional validation dataset from 30 November 2026 is available in:

validation/validation_data.csv

This dataset is provided separately from the live local database.

## 10. Stop the System

Stop the frontend by pressing Ctrl+C in its terminal.

From the backend directory:

```bash
docker compose stop
```

Do not use docker compose down -v unless permanent deletion of the local database volume is intended.

## 11. Security and Limitations

Do not commit .env or .env.local files.

Use unique local passwords and authentication secrets.

The system is an academic research prototype and has not been certified for operational winter maintenance decisions.

Review dependency security warnings before any production deployment.
