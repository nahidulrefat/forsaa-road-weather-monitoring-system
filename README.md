**# Forssa Road Weather Monitoring System**



A road weather monitoring and decision-support system for optimized winter road maintenance using real-time weather observations, open data and rule-based treatment recommendations.



**## 1. Project Overview**



The Forssa Road Weather Monitoring System is an applied research prototype associated with a bachelor's thesis at Häme University of Applied Sciences (HAMK), Finland.



The system integrates road weather observations from Fintraffic's Digitraffic service and weather forecasts from the Finnish Meteorological Institute (FMI) to support data-driven winter maintenance planning in the Forssa region.



The primary objective is to investigate how real-time environmental monitoring and automated treatment recommendations can support road safety, improve maintenance efficiency and reduce unnecessary road salt consumption.



**## 2. Project Objectives**



\- Monitor road weather conditions in the Forssa region.

\- Automate weather data collection and storage.

\- Identify environmental conditions associated with slippery roads and potential freezing risks.

\- Generate rule-based winter maintenance recommendations.

\- Provide an interactive dashboard for real-time monitoring and historical analysis.

\- Support environmentally sustainable winter maintenance planning.

\- Ensure traceability between weather observations and treatment recommendations.



**## 3. Key Features**



\### Real-Time Road Weather Monitoring



\- Identification of road weather stations within a 50 km radius of Forssa.

\- Automated data collection at five-minute intervals from up to 15 selected stations.

\- Monitoring of air temperature, road surface temperature, humidity, dew point, friction, residual salt and road surface conditions, subject to sensor availability.



**### Treatment Decision Engine**



The system uses a multi-factor, rule-based decision engine to evaluate road weather conditions and generate maintenance recommendations.



**The decision engine considers:**



\- Road surface temperature

\- Dew point and condensation risk

\- Road surface friction

\- Residual salt

\- Weather warning indicators

\- Road surface conditions

\- Precipitation



**Recommendations are classified into six urgency levels:**



| Level | Classification |

|---|---|

| 0 | NONE |

| 1 | MONITOR |

| 2 | PREVENTIVE |

| 3 | STANDARD |

| 4 | URGENT |

| 5 | CRITICAL |



Each recommendation includes a treatment type, recommended salt quantity, confidence value, suggested reassessment interval and decision reasoning.



An URGENT recommendation does not necessarily indicate a sub-zero road surface temperature. The decision engine also considers condensation risk when the road surface temperature is equal to or below the dew point.



**### Weather Forecast Integration**



\- Integration with FMI Open Data.

\- Retrieval of weather forecasts for the upcoming 24 hours.

\- Identification of potential upcoming weather-related risk periods.



**### Interactive Dashboard**



\- Live road weather observations.

\- Station-level monitoring.

\- Priority alerts and treatment recommendations.

\- Historical temperature trends.

\- Treatment recommendation history.

\- Risk frequency visualization.

\- English and Finnish language support.

\- Demonstration role-based authentication.



**### Database and Traceability**



Weather observations and treatment recommendations are stored in a PostgreSQL database with PostGIS support.



Treatment recommendations are associated with their corresponding stored weather readings through unique identifiers, enabling transparent analysis and verification of decision-making results.



**## 4. System Architecture**



The system follows a modular architecture consisting of external data sources, a background data collector, a treatment decision engine, a relational database, a REST API and a web-based dashboard.



```mermaid

flowchart TD

&#x20;   A\[Digitraffic Open Data] --> C\[Data Collector]

&#x20;   B\[FMI Open Data] --> C

&#x20;   C --> D\[Weather Data Processing]

&#x20;   D --> E\[Treatment Decision Engine]

&#x20;   D --> F\[PostgreSQL / PostGIS]

&#x20;   E --> F

&#x20;   F --> G\[FastAPI Backend]

&#x20;   G --> H\[Next.js Dashboard]

&#x20;   H --> I\[Live Monitoring]

&#x20;   H --> J\[Historical Analysis]

&#x20;   H --> K\[Treatment Recommendations]

```



**## 5. Technology Stack**



| Component | Technology |

|---|---|

| Backend programming language | Python 3.11 |

| Backend framework | FastAPI |

| Frontend framework | Next.js 16.1.6 |

| Frontend library | React 19 |

| Frontend language | TypeScript |

| User interface styling | Tailwind CSS |

| Data visualization | Recharts |

| Database | PostgreSQL 15 |

| Spatial database extension | PostGIS |

| Containerization | Docker |

| Service orchestration | Docker Compose |

| Reverse proxy | Nginx |

| Authentication | JSON Web Token (JWT) |

| Version control | Git and GitHub |

| Road weather data | Fintraffic Digitraffic |

| Weather forecasts | FMI Open Data |



**## 6. Repository Structure**



```text

forsaa-road-weather-monitoring-system/

│

├── backend/

│   ├── src/

│   │   ├── api.py

│   │   ├── collector.py

│   │   ├── config.py

│   │   ├── database.py

│   │   ├── digitraffic\_client.py

│   │   ├── fmi\_client.py

│   │   ├── treatment\_algorithm.py

│   │   └── translations.py

│   │

│   ├── database/

│   │   └── schema.sql

│   ├── dashboard/

│   ├── Dockerfile

│   ├── docker-compose.yml

│   ├── requirements.txt

│   ├── nginx.conf

│   └── .env.example

│

├── frontend/

│   ├── app/

│   ├── components/

│   ├── lib/

│   ├── public/

│   ├── types/

│   ├── middleware.ts

│   ├── package.json

│   └── .env.example

│

├── validation/

│   └── validation\_data.csv

│

├── SETUP-WINDOWS.md

├── .gitignore

└── README.md

```



**## 7. Installation and Configuration**



**### Prerequisites**



**Ensure the following software is installed:**



\- Git

\- Docker Desktop

\- Docker Compose

\- Node.js 20.9 or later

\- npm

\- Internet connection for external weather data services



**### Step 1: Clone the Repository**



```bash

git clone https://github.com/nahidulrefat/forsaa-road-weather-monitoring-system.git



cd forsaa-road-weather-monitoring-system

```



**### Step 2: Configure the Backend**



Navigate to the backend directory:



```bash

cd backend

```



**Create a local environment configuration file:**



```bash

cp .env.example .env

```



Configure the database credentials in the `.env` file. Use a strong, unique database password.



**Start the backend services:**



```bash

docker compose up --build -d

```



Check the service status:



```bash

docker compose ps

```



Inspect the data collector logs:



```bash

docker compose logs --tail=40 collector

```



The backend API is available at:



```text

http://localhost:8000

```



API health endpoint:



```text

http://localhost:8000/health

```



Interactive API documentation:



```text

http://localhost:8000/docs

```



**### Step 3: Configure the Frontend**



Open a separate terminal and navigate to the frontend directory.



```bash

cd frontend

```



**Install the required dependencies:**



```bash

npm ci

```



**Create the frontend environment configuration:**



```bash

cp .env.example .env.local

```



**Configure the following environment variables:**



```env

NEXT\_PUBLIC\_API\_URL=http://localhost:8000/api

NEXT\_PUBLIC\_WS\_URL=ws://localhost:8000



JWT\_SECRET=

DEMO\_ADMIN\_PASSWORD=

DEMO\_OPERATOR\_PASSWORD=

DEMO\_VIEWER\_PASSWORD=

```



Generate a secure JWT secret using:



```bash

node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

```



Assign the generated value to `JWT\_SECRET` and configure strong passwords for the required demonstration accounts.



Never commit actual passwords, JWT secrets or private environment configuration files to the repository.



**Start the frontend development server:**



```bash

npm run dev -- --hostname 127.0.0.1

```



**Open the dashboard in a web browser:**



```text

http://127.0.0.1:3000

```



**### Step 4: Authentication**



The prototype supports three demonstration user roles:



| Role | Demonstration email |

|---|---|

| Administrator | admin@example.invalid |

| Operator | operator@example.invalid |

| Viewer | viewer@example.invalid |



Use the corresponding password configured in the local `.env.local` file.



**## 8. Functional Validation**



A functional validation was conducted on 30 November 2026 using live road weather observations from the Digitraffic service.



The validation focused on automated data collection, treatment recommendation generation, database storage and traceability between weather readings and recommendations.



**### Validation Summary**



| Parameter | Result |

|---|---|

| Validation date | 30 November 2026 |

| Start time | 22:22:06 EET |

| End time | 23:02:13 EET |

| Validation duration | Approximately 40 minutes |

| Stations included | 15 |

| Collection interval | 5 minutes |

| Collection rounds represented | 9 |

| Linked recommendation records | 135 |

| Unique linked weather reading IDs | 135 |



**### Treatment Recommendation Distribution**



| Urgency level | Count | Percentage |

|---|---:|---:|

| NONE | 0 | 0.00% |

| MONITOR | 0 | 0.00% |

| PREVENTIVE | 31 | 22.96% |

| STANDARD | 0 | 0.00% |

| URGENT | 104 | 77.04% |

| CRITICAL | 0 | 0.00% |

| \*\*Total\*\* | \*\*135\*\* | \*\*100.00%\*\* |



The validation demonstrated the prototype's ability to collect weather observations, generate treatment recommendations and store linked records for subsequent analysis.



**### Decision Traceability**



The validation dataset includes the weather measurements and corresponding decision reasoning associated with each stored recommendation.



For example, an URGENT recommendation was generated for station 16006 under the following conditions:



| Parameter | Value |

|---|---|

| Road surface temperature | 1.5°C |

| Dew point | 2.3°C |

| Residual salt | 0.0 g/m² |

| Road condition | Moist |

| Recommendation | URGENT |



This example illustrates how the decision engine evaluates condensation risk and other environmental factors rather than relying exclusively on sub-zero road surface temperatures.



The recommendation represents the algorithm's assessment and does not independently confirm actual ice formation.



**### Validation Dataset**



The dataset used for the functional validation is available in:



\[validation/validation\_data.csv](validation/validation\_data.csv)



**The dataset contains:**



\- Recommendation identifiers

\- Weather reading identifiers

\- Station identifiers

\- Measurement timestamps

\- Recommendation timestamps

\- Air and road surface temperatures

\- Dew point

\- Friction measurements

\- Residual salt measurements

\- Road surface conditions

\- Treatment urgency classifications

\- Recommended treatment types

\- Recommended salt quantities

\- Confidence values

\- Decision reasoning



The dataset supports verification and reproducibility of the reported functional validation results.



**## 9. Database Verification**



The following command can be used to verify the number of stored weather readings:



```bash

docker compose exec db psql -U postgres -d road\_weather -c "SELECT COUNT(\*) FROM weather\_readings;"

```



To inspect the distribution of linked treatment recommendations:



```bash

docker compose exec db psql -U postgres -d road\_weather -c "SELECT urgency\_name, COUNT(\*) FROM treatment\_recommendations WHERE weather\_reading\_id IS NOT NULL GROUP BY urgency\_name;"

```



To verify recommendation traceability:



```bash

docker compose exec db psql -U postgres -d road\_weather -c "SELECT COUNT(\*) AS total, COUNT(weather\_reading\_id) AS linked FROM treatment\_recommendations;"

```



These commands query the current database. The committed validation CSV represents the fixed dataset used for the reported validation results.



**## 10. Environmental and Practical Relevance**



Winter road maintenance requires a balance between road safety, operational efficiency and environmental protection.



**Excessive road salt application can contribute to:**



\- Corrosion of road infrastructure and vehicles.

\- Soil and groundwater contamination.

\- Increased chloride concentrations in surface waters.

\- Damage to roadside vegetation.

\- Increased maintenance expenditure.



By combining weather observations with rule-based treatment recommendations, the system investigates opportunities to support more targeted and resource-efficient winter maintenance.



Actual reductions in salt consumption, environmental impact and maintenance expenditure require further operational validation.



**## 11. Limitations**



The system is an academic research and decision-support prototype.



Current limitations include:



\- Dependence on external weather data availability and quality.

\- Missing measurements from some road weather sensors.

\- Repeated sensor observations across collection intervals.

\- Limited duration of functional validation.

\- Absence of independent field verification of road surface ice formation.

\- No operational measurement of actual salt savings.

\- Demonstration authentication rather than production-grade access control.



The system is not intended to replace professional winter maintenance decisions or independently control road treatment operations.



**## 12. Security and Configuration**



The documented configuration is intended for local development and academic demonstration.



Before any public or operational deployment, the system requires further security assessment, dependency vulnerability remediation, production-grade authentication and appropriate access controls.



Sensitive configuration files must remain excluded from version control.



**## 13. Future Development**



Potential areas for further development include:



\- Extended validation across different winter weather conditions.

\- Calibration of treatment decision thresholds.

\- Integration with actual winter maintenance operation records.

\- Improved handling of missing and repeated sensor measurements.

\- Evaluation of treatment recommendation accuracy.

\- Quantitative assessment of salt consumption and maintenance costs.

\- Production-grade security and deployment infrastructure.



**## 14. Data Sources**



**### Fintraffic Digitraffic**



Open road traffic and road weather information for Finland.



https://www.digitraffic.fi/en/road-traffic/



**### Finnish Meteorological Institute**



Open meteorological observations and weather forecast services.



https://en.ilmatieteenlaitos.fi/open-data



**## 15. Academic Context**



**\*\*Thesis title:\*\*** A Road Weather Monitoring System for Optimized Winter Maintenance Using Digitraffic Data



**\*\*Institution:\*\*** Häme University of Applied Sciences (HAMK)



\*\*Degree programme:\*\* Information and Communication Technology, Bioeconomy



**\*\*Project area:\*\*** Forssa, Finland



**\*\*Project type:\*\*** Bachelor's thesis research prototype



**## 16. Project Status**



The system has undergone local functional validation, including backend operation, automated weather data collection, treatment recommendation generation, database integration and dashboard visualization.



The source code and functional validation dataset are maintained in this repository to support academic review, technical verification and reproducibility.



\---



Forssa Road Weather Monitoring System | HAMK | 2026

