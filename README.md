# TokenWise – LLM Cost Optimizer

TokenWise is a web-based LLM Cost Optimizer that helps developers and businesses estimate their monthly AI API expenses and identify potential cost-saving opportunities. Users can enter their AI workload manually or describe it in plain English, review the extracted details, and generate a shareable cost optimization report.

## Features

- **Multi-provider model support:** Compare models across OpenAI, Anthropic, Google, Mistral, DeepSeek, and Groq.
- **AI-powered workload intake:** Convert plain-English workload descriptions into structured workload data using Gemini.
- **Manual workload input:** Add multiple workloads and edit extracted values before calculation.
- **Deterministic cost calculation:** Estimate current and optimized monthly costs using model pricing data.
- **Optimization recommendations:** Compare suitable models and identify potential savings.
- **Prompt caching and batch pricing:** Estimate savings from repeated input prefixes and eligible requests.
- **Top 3 model comparison:** Compare recommended models by provider, quality tier, and estimated cost.
- **Lead capture:** Store submitted leads in Neon PostgreSQL.
- **Shareable reports:** Generate unique public report URLs without requiring user login.

## Technology Stack

### Frontend
- React
- TypeScript
- React Router
- CSS

### Backend
- Node.js
- Express.js
- JavaScript
- PostgreSQL
- Neon
- Google Gemini API
- Zod
- Express Rate Limit

## Project Structure

```text
tokenwise/
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── App.tsx
│       └── ...
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   └── tests/
│   ├── scripts/
│   ├── server.js
│   └── package.json
├── README.md
├── ARCHITECTURE.md
└── ...
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Neon PostgreSQL account
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/hiteshkhatri74/Tokenwise.git
cd Tokenwise
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
DATABASE_URL=your_neon_postgresql_connection_string
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_supported_gemini_model
FRONTEND_URL=http://localhost:3000
```

### 3. Start the backend

```bash
npm run dev
```

### 4. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 5. Start the frontend

```bash
npm start
```

The frontend runs locally at `http://localhost:3000` and the backend at `http://localhost:5000`, subject to the configured ports.

## Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| DATABASE_URL | Neon PostgreSQL connection string |
| GEMINI_API_KEY | Gemini API key |
| GEMINI_MODEL | Gemini model used for workload parsing |
| FRONTEND_URL | Allowed frontend origin |

Never commit `.env` files or API keys to GitHub.

## Application Flow

1. A user opens the workload analysis page.
2. The user enters workload information manually or describes it in plain English.
3. Gemini extracts structured workload information.
4. The user reviews and edits the extracted information.
5. The backend calculates estimated costs and recommendations.
6. The results page displays cost comparisons and savings.
7. The user can submit contact information.
8. A unique public report URL can be shared.

## Testing

Backend automated tests are available in:

```text
backend/src/tests/
```

Run them using:

```bash
cd backend
npm test
```

The development test run previously completed with 27 passing tests. Re-run the test suite against the final submission before publishing.

## Decisions and Trade-offs

1. **React instead of Next.js:** React was selected to build a component-based frontend with a separate Express backend. This keeps frontend and backend responsibilities independent.
2. **JavaScript backend:** Express and JavaScript were used for backend development to keep implementation straightforward, while TypeScript is used on the frontend.
3. **Gemini for intake only:** AI is used to extract workload details, not to calculate costs. This keeps cost calculations deterministic.
4. **Neon PostgreSQL:** Neon provides managed PostgreSQL storage for reports, workloads, and leads without maintaining a database server.
5. **Rule-based recommendations:** Model filtering and cost comparison use backend logic instead of relying on LLM-generated recommendations. This improves reproducibility, although quality-tier assumptions still require validation.

## Deployment

**Live application:** https://tokenwise-app-fawn.vercel.app/

**GitHub repository:** https://github.com/hiteshkhatri74/Tokenwise

## Screenshots and Demo

Add at least three screenshots of the deployed application:

1. Landing page
2. Workload input and AI intake
3. Cost optimization results and lead capture

**Demo video:** https://drive.google.com/file/d/1a2R1izCZszsXrLFIQfqTYvqbMoshMPMM/view?usp=sharing

<img width="1904" height="904" alt="Screenshot (1039)" src="https://github.com/user-attachments/assets/d590502e-9153-4c5d-aa24-5b38ce5df66a" />
<img width="1894" height="902" alt="Screenshot (1040)" src="https://github.com/user-attachments/assets/24aed0be-1ccf-427c-88ec-f6b24a34137f" />
<img width="1875" height="910" alt="Screenshot (1041)" src="https://github.com/user-attachments/assets/72cbd21d-d243-4f95-9ee4-0a149c4a349f" />
<img width="1886" height="914" alt="Screenshot (1042)" src="https://github.com/user-attachments/assets/af2683ce-2695-4753-988c-7646af444b07" />


## Limitations

- Model pricing and quality tiers must be verified against official provider sources.
- Estimated savings depend on the accuracy of workload inputs and pricing assumptions.
- Model quality tiers are approximations and do not guarantee equivalent output quality.
- Email delivery and social sharing metadata require separate verification before production use.
