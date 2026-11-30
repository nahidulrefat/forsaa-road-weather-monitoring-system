# Local setup (Windows 11)

Install Docker Desktop with WSL 2, Git and Node.js LTS (at least 20.9 for Next.js 16). Start Docker Desktop. Open PowerShell in the extracted repository folder.

## Backend
```powershell
cd backend
Copy-Item .env.example .env
notepad .env
```
Replace DB_PASSWORD with a new strong local password (use letters and numbers to avoid connection-string escaping issues). Save. Do not commit .env.
```powershell
docker compose up --build -d db api collector
docker compose ps
docker compose logs --tail 80 api collector
```
Open http://localhost:8000/health and http://localhost:8000/docs. The collector needs internet access. Check logs for successful inserts; a health response alone is not validation.

## Frontend
Open a second PowerShell in the repository folder.
```powershell
cd frontend
Copy-Item .env.example .env.local
notepad .env.local
```
Set JWT_SECRET to a new random value of at least 32 characters and DEMO_ADMIN_PASSWORD to a new strong password. Leave other demo passwords empty to disable those accounts. Keep the local API and WebSocket URLs. Save.
```powershell
npm.cmd ci
npm.cmd run dev -- --hostname 127.0.0.1
```
Open http://localhost:3000/login and sign in with admin@example.invalid and your new local password. If the dashboard does not load, inspect browser and backend logs. Do not use real production credentials.

## Stop
Ctrl+C in the frontend terminal; from backend run `docker compose stop`. Do not run `docker compose down -v` because it deletes the local database volume.

These instructions are based on the recovered code and have not been integration-tested. Record actual versions, errors, timestamps and outputs during testing. New data is not original April data.
