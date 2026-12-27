# BUILD LOG — TokenWise

## Day 1 — December 21, 2026

**Hours worked:** Not separately tracked.

### Shipped Today
- Reviewed the Credex assignment requirements.
- Planned the TokenWise LLM Cost Optimizer application.
- Identified the main features, including workload input, AI-powered intake, cost optimization, model recommendations, and report generation.
- Planned a separate frontend and backend architecture.
- Selected React with TypeScript for the frontend.
- Selected Node.js and Express.js with JavaScript for the backend.
- Selected Neon PostgreSQL for database storage.

### Learned
- How to break a full-stack assignment into smaller development tasks.
- How to separate frontend and backend responsibilities.
- Why a structured architecture is important for a full-stack application.

### Stuck On
- Understanding the complete assignment scope and prioritizing the required features.

### Tomorrow
- Set up the frontend and backend project structure.
- Configure Express and Neon PostgreSQL.
- Start implementing the model catalog and cost calculation logic.

---

## Day 2 — December 22, 2026

**Hours worked:** Not separately tracked.

### Shipped Today
- Created the initial project structure with separate frontend and backend directories.
- Set up the React frontend.
- Configured the Node.js and Express backend.
- Installed the required backend dependencies.
- Configured the Neon PostgreSQL connection.
- Organized backend code into configuration, controllers, routes, services, middleware, and tests.
- Started designing the model catalog structure.

### Learned
- How to organize a full-stack project.
- How to connect an Express application to Neon PostgreSQL.
- How to manage backend configuration using environment variables.
- Why reusable backend services improve maintainability.

### Stuck On
- Designing a consistent model catalog for multiple AI providers.

### Tomorrow
- Implement model pricing and monthly cost calculations.
- Start building the workload validation and recommendation logic.

---

## Day 3 — December 23, 2026

**Hours worked:** Not separately tracked.

### Shipped Today
- Continued backend implementation.
- Created the initial model catalog.
- Implemented the monthly cost calculation service.
- Started handling input and output token pricing.
- Added support for multiple workload parameters.
- Started writing automated tests for the cost calculator.
- Continued database integration.

### Learned
- How LLM API costs are calculated using token consumption and per-token pricing.
- Why input and output token prices must be handled separately.
- How to write reusable calculation functions and test them independently.

### Stuck On
- Handling optimization features such as prompt caching, batch processing, and committed capacity without double-counting savings.

### Tomorrow
- Continue the cost engine implementation.
- Add workload parsing and model recommendation functionality.
- Commit the initial project to GitHub.

---

## Day 4 — December 24, 2026

**Hours worked:** Not separately tracked.

### GitHub Milestone
`First commit`

### Shipped Today
- Created the first GitHub commit.
- Pushed the initial frontend and backend project structure to the repository.
- Continued implementing the backend cost calculation services.
- Added to the model catalog.
- Started implementing workload parsing functionality.
- Worked on the structure of the optimization engine.

### Learned
- How to maintain project progress using Git and GitHub.
- Why pricing information should be separated from calculation logic.
- How different optimization techniques affect estimated monthly costs.

### Stuck On
- Handling different pricing features and keeping optimization calculations consistent.

### Tomorrow
- Implement workload parsing using Gemini.
- Add structured response validation.
- Improve model recommendations and cost optimization.

---

## Day 5 — December 25, 2026

**Hours worked:** Not separately tracked.

### GitHub Milestone
`feat: implement backend cost calculation and workload parsing`

### Shipped Today
- Implemented backend cost calculation functionality.
- Added Google Gemini integration for plain-English workload parsing.
- Added Zod schema validation for structured AI responses.
- Implemented workload validation.
- Added model recommendation functionality.
- Continued developing optimization calculations.
- Added support for workload details such as monthly requests, average input tokens, average output tokens, task type, quality requirement, and optimization percentages.
- Worked on backend automated tests.

### Learned
- How to convert natural-language descriptions into structured workload information.
- Why LLM-generated responses must be validated before being used.
- Why numerical cost calculations should remain deterministic.
- How to handle missing or inferred workload information.

### Stuck On
- Correctly extracting percentage values from natural-language descriptions.
- Handling incomplete workload descriptions and AI service availability issues.

### Tomorrow
- Complete remaining backend APIs.
- Integrate reports and workloads with Neon PostgreSQL.
- Start connecting frontend functionality to backend APIs.

---

## Day 6 — December 26, 2026

**Hours worked:** Not separately tracked.

### GitHub Milestone
`feat: add backend implementation`

### Shipped Today
- Continued and expanded the backend implementation.
- Added report generation functionality.
- Implemented report and workload database operations.
- Added public report retrieval using unique share tokens.
- Implemented lead capture functionality.
- Added API routes for reports, workloads, leads, and model information.
- Worked on request validation and rate limiting.
- Tested report generation and database persistence.
- Continued improving backend automated tests.

### Learned
- How to build REST APIs for report generation and lead capture.
- How to store related report and workload information in PostgreSQL.
- How share tokens can provide public access to reports without requiring user login.
- Why API validation and rate limiting are important.

### Stuck On
- Maintaining consistent data between the frontend, backend, and database.
- Handling duplicate lead submissions and report retrieval errors.

### Tomorrow
- Complete frontend and backend integration.
- Implement the results page and model comparison.
- Test the complete workload-to-results flow.

---

## Day 7 — December 27, 2026

**Hours worked:** Not separately tracked.

### GitHub Milestone
`feat: update frontend and backend`

### Shipped Today
- Updated the React frontend and backend integration.
- Completed the main workload input flow.
- Added plain-English workload intake using Gemini.
- Added manual review and editing of AI-extracted workload information.
- Added inferred-field notifications so users can identify estimated values.
- Implemented the results page displaying current monthly cost, optimized monthly cost, monthly savings, and annual savings.
- Added workload breakdown and recommended model information.
- Implemented Top 3 Model Comparison.
- Added the lead capture form with email, company, role, and monthly AI spend fields.
- Connected lead submission to the backend and Neon PostgreSQL.
- Tested successful lead submission and duplicate lead rejection.
- Tested report generation and public report access using share tokens.
- Reviewed the GitHub commit history and documented development milestones.
- Prepared the required assignment documentation drafts.
- Reviewed the remaining production deployment and submission requirements.

### Learned
- How to integrate multiple frontend pages with backend APIs.
- Why users should review AI-extracted information before generating a cost report.
- How to present model comparisons and estimated savings.
- Why documentation, testing, security, and deployment are essential parts of a complete software project.

### Stuck On
- Verifying model pricing against official provider sources.
- Completing and verifying all required documentation.
- Conducting three genuine customer conversations.
- Replacing localhost URLs with production-ready environment variables.
- Configuring and testing production deployment.
- Verifying production-specific requirements such as social sharing metadata and email delivery.

### Final Status
- Core frontend and backend functionality implemented.
- Backend automated tests previously completed with 27 passing tests.
- Main workload-to-results flow manually tested.
- Lead capture and public report functionality tested.
- Documentation and production deployment preparation remain part of final submission work.

**Final development log entry — December 27, 2026.**