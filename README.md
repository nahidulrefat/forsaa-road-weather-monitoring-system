# Forssa Road Weather Monitoring System

Recovered prototype for the HAMK thesis on winter maintenance using Digitraffic data. This is a sanitized local-development snapshot, not a verified copy of the April 2026 deployment. No historical measurements are included.

## Provenance
Recovered from the supplied source archive; original repositories: https://github.com/drbetique/road-weather-system and https://github.com/drbetique/road-weather-dashboard. Repository ownership is not proof of authorship. Confirm rights and individual contributions before sharing. No new license is granted by this packaging.

## Structure
- `backend/`: FastAPI, collector, decision engine, Digitraffic/FMI clients, PostgreSQL schema, Docker configuration and legacy static dashboard.
- `frontend/`: Next.js 16.1.6 dashboard, API client and demonstration authentication.
- `SETUP-WINDOWS.md`: proposed local setup.
- `REVISION-NOTES.md`: packaging changes and limitations.

This prototype is for research and demonstration, not operational road treatment decisions. Do not expose it to the internet. Original results remain unverified.
