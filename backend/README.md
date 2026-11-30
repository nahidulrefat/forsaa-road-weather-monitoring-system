# Road Weather Monitoring System — Backend

## Overview

The backend provides data collection, weather analysis, database storage and rule-based treatment recommendations for winter road maintenance in the Forssa region, Finland.

The system is developed as an applied research prototype for a bachelor's thesis at Häme University of Applied Sciences (HAMK).

## Technology Stack

- Python 3.11
- FastAPI
- PostgreSQL 15
- PostGIS
- Docker and Docker Compose
- Digitraffic Road Weather API
- Finnish Meteorological Institute (FMI) Open Data

## Core Functionality

- Discovery of active road weather stations within 50 km of Forssa.
- Periodic collection of observations from the 15 closest stations.
- Weather data collection at five-minute intervals.
- Integration of 24-hour weather forecasts.
- Rule-based winter maintenance recommendations.
- Persistent storage of weather observations and recommendations.
- Historical data access through the backend API.
- Traceability between newly stored recommendations and their associated weather readings.

## Source Code Structure

| File | Responsibility |
|---|---|
| src/api.py | FastAPI application and API endpoints |
| src/config.py | System configuration and thresholds |
| src/collector.py | Periodic data collection and recommendation generation |
| src/database.py | Database operations |
| src/digitraffic_client.py | Digitraffic API integration |
| src/fmi_client.py | FMI forecast integration |
| src/treatment_algorithm.py | Rule-based treatment decision engine |
| database/schema.sql | Database schema |
| docker-compose.yml | Container orchestration |
| Dockerfile | Backend container configuration |
| requirements.txt | Python dependencies |

## Treatment Decision Engine

The decision engine evaluates available environmental observations, including road surface temperature, dew point, friction, residual salt, precipitation and road conditions.

The recommendation categories are:

- NONE
- MONITOR
- PREVENTIVE
- STANDARD
- URGENT
- CRITICAL

An URGENT recommendation does not necessarily indicate a sub-zero road surface temperature. The algorithm can also assign this category when the evaluated road surface temperature is equal to or below the dew point.

This rule indicates potential condensation-related risk and does not independently confirm the presence of ice.

## Local Installation

From the backend directory, create a local environment configuration:

```bash
cp .env.example .env
```

Configure the database credentials before starting the services.

```bash
docker compose up --build -d db api collector
```

Check the service status:

```bash
docker compose ps
```

Inspect the collector logs:

```bash
docker compose logs --tail=40 collector
```

## API Access

- Health check: http://localhost:8000/health
- Interactive API documentation: http://localhost:8000/docs

## Functional Validation

Functional testing was conducted on 30 November 2026 using live road weather observations.

The testing demonstrated data collection, database storage, recommendation generation and linkage between weather observations and treatment recommendations.

The exported validation dataset is available at:

[Validation dataset](../validation/validation_data.csv)

## Data Sources

- Digitraffic: https://www.digitraffic.fi/en/road-traffic/
- Finnish Meteorological Institute: https://en.ilmatieteenlaitos.fi/open-data

## Limitations

The system is a research prototype intended to support maintenance decision-making. Recommendations are not a substitute for professional road condition assessment.

Functional testing does not establish operational safety, prediction accuracy or actual reductions in salt consumption.

## Security

Local environment files and authentication credentials must not be committed to the repository.

## Academic Context

Bachelor's Thesis in Information and Communication Technology

Häme University of Applied Sciences (HAMK), Finland.
