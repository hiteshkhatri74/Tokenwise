# Architecture – TokenWise

## 1. Project Overview

TokenWise is an LLM Cost Optimizer that helps users calculate their AI API costs and find ways to reduce them.

Users can enter workload details manually or describe their AI usage in plain English. TokenWise analyzes the workload, compares AI models, and displays estimated cost savings.

## 2. System Architecture

The application has four main parts:

1. **Frontend:** Collects user input and displays results.
2. **Backend:** Handles APIs, calculations, and application logic.
3. **Gemini AI:** Converts plain-English descriptions into structured workload data.
4. **Database:** Stores reports, workloads, and lead information.

### Architecture Flowchart

```mermaid
flowchart TD
    A[User] --> B[React Frontend]

    B --> C[Manual Workload Input]
    B --> D[AI Workload Description]

    D --> E[Node.js + Express Backend]
    C --> E

    E --> F[Gemini AI]
    F --> G[Extract Workload Data]
    G --> H[Validate Data]

    H --> E
    E --> I[Cost Calculator]
    I --> J[Model Recommendation]
    J --> K[Optimization Results]

    K --> L[Neon PostgreSQL]
    L --> M[Shareable Report]

    B --> N[Lead Capture Form]
    N --> E
    E --> L
```

## 3. Technologies Used

### Frontend – React and TypeScript

React and TypeScript are used to build the user interface.

The frontend contains:
- Landing page
- Workload input form
- AI workload description
- Cost analysis results
- Lead capture form

### Backend – Node.js and Express.js

Node.js and Express.js handle the application's backend operations.

The backend manages:
- Workload APIs
- Model information
- Cost calculations
- Model recommendations
- Report generation
- Lead submissions

### Database – Neon PostgreSQL

Neon PostgreSQL stores:
- Reports
- Workload details
- Lead information

### AI – Google Gemini

Gemini converts plain-English workload descriptions into structured data.

Zod validates the extracted data before it is sent back to the frontend.

## 4. Application Workflow

1. The user opens the TokenWise website.
2. The user enters workload details manually or describes the workload in plain English.
3. Gemini extracts the workload information.
4. The backend validates the extracted information.
5. The user reviews and edits the information.
6. The backend calculates the current AI usage cost.
7. The recommendation engine compares suitable AI models.
8. The optimization engine calculates estimated savings.
9. The results are displayed to the user.
10. The report is stored in Neon PostgreSQL.
11. A unique shareable report link is generated.
12. The user can submit contact details through the lead form.

## 5. Cost Calculation

TokenWise uses JavaScript functions to calculate AI usage costs.

The main backend services are:

- `modelCatalog.js` – Contains model and pricing information.
- `costCalculator.js` – Calculates monthly AI costs.
- `recommendationEngine.js` – Finds suitable alternative models.
- `optimizationEngine.js` – Calculates estimated savings.
- `routingEngine.js` – Estimates costs using multiple models.

Gemini is only used for understanding workload descriptions. All cost calculations are performed using backend code.

## 6. AI Error Handling

- AI requests are handled by the backend.
- API keys are stored in environment variables.
- Workload descriptions are limited to 5,000 characters.
- Rate limiting is applied to API requests.
- If AI parsing fails, users can use the manual workload form.
- A hard daily AI spending limit still needs final verification.

## 7. Security

- API keys are not exposed in frontend code.
- Backend APIs validate incoming data.
- Rate limiting helps control excessive requests.
- Public reports should not expose private lead information.
- Production CORS settings should allow only the deployed frontend.

## 8. Future Improvements

If TokenWise grows to support 10,000 reports per day, the following improvements can be considered:

- Improve database query performance.
- Add database indexes.
- Cache model pricing information.
- Use background jobs for time-consuming operations.
- Add application monitoring and error logging.
- Run multiple backend server instances.
- Improve API usage and spending controls.

These improvements are future plans and are not claimed as completed features.