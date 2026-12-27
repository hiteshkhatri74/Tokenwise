# Retrospective – TokenWise

## 1. The Hardest Bug I Hit and How I Found It

One of the most challenging parts of building TokenWise was getting the workload data to move correctly through the frontend, backend, and database.

The application accepts workload information from both a manual form and an AI-powered plain-English intake. These two paths needed to produce the same structured data so that the cost engine could process them consistently.

I had to investigate issues involving API responses, field names, validation, and database queries. In one case, the report-sharing endpoint also encountered an SQL syntax issue. I fixed the query and tested the public report endpoint again.

Another challenge occurred during AI workload parsing. Gemini initially returned percentage values as fractions, such as 0.2, instead of percentages such as 20. I clarified the prompt to require values between 0 and 100 and tested the output again.

The main lesson was that successful API calls do not automatically mean the complete application works correctly. Data must be validated at every boundary, and the frontend, backend, and database must agree on the same schema.

## 2. A Decision I Reversed During the Week

An important architectural decision was keeping AI separate from cost calculations.

The workload intake feature benefits from an LLM because users describe their workloads in natural language. However, using an LLM to calculate monthly cost or savings would make the results harder to reproduce and verify.

I therefore used Gemini for structured workload extraction and kept numerical calculations in backend services.

This decision also made it easier to test the cost engine independently of the AI service. When Gemini was unavailable due to an API service error, the manual workload form remained an alternative input path.

The decision reinforced an important engineering principle: use AI where interpretation is useful, but prefer deterministic code for calculations that must be consistent.

## 3. How My Intake Prompt Evolved

The workload intake prompt needed improvement during testing.

One issue was percentage interpretation. A description specifying that 20% of input tokens were repeated could result in a fractional value such as 0.2. However, the backend schema expected a percentage between 0 and 100.

I updated the prompt to explicitly state that percentages must be represented as whole percentage values between 0 and 100, never as fractions.

I also clarified that the model must not invent provider or model names. Missing provider or model information should be returned as null so the user can select it manually.

Another improvement was requiring the model to mark estimated and defaulted values in `inferredFields`. This allows users to distinguish extracted information from assumptions.

The final approach combines prompt instructions with Zod validation. Prompt instructions guide the model, while schema validation protects the application from malformed output.

## 4. How I Used AI Coding Tools

I used ChatGPT as a development assistant for understanding requirements, planning the application structure, debugging, writing code, and reviewing implementation decisions.

I did not treat generated code as automatically correct. I checked API responses, ran backend tests, and verified important frontend flows in the browser.

One example was the AI parser's percentage output. The initial result did not match the backend's expected representation. I identified the mismatch and refined the prompt.

I also learned that an AI-generated explanation is not proof that a feature works. Actual testing is necessary, especially for cost calculations, database queries, and API integration.

AI tools helped accelerate development, but I remained responsible for understanding and verifying the code.

## 5. Self-Rating

**Discipline: [1–10]** – My rating should reflect the actual consistency of my work during the six-day assignment.

**Code quality: [1–10]** – I used separate frontend and backend responsibilities, reusable components, backend services, and automated tests. Further review is needed for production readiness.

**Design sense: [1–10]** – I focused on making workload entry, model comparisons, and cost results understandable to users.

**Problem-solving: [1–10]** – I debugged API integration, database queries, AI extraction, and calculation issues through testing and iteration.

**Product thinking: [1–10]** – I considered the complete journey from workload entry to optimization results, lead capture, and shareable reports.

**Note:** Final ratings should be selected honestly by the developer based on the actual work performed.