# Product Metrics – TokenWise

## 1. North Star Metric

**Monthly Qualified Cost Reports Generated**

A qualified report is a successfully generated report containing workload information and a cost comparison.

This metric is more meaningful than daily active users because TokenWise is a utility that users may only need a few times per year.

A growing number of qualified reports indicates that users are finding enough value to complete the analysis.

## 2. Input Metrics

### Workload Form Completion Rate

Percentage of users who start the workload form and successfully generate a report.

This indicates whether the workload entry experience is understandable.

### AI Intake Success Rate

Percentage of valid AI parsing requests that return schema-valid workload data.

This measures the reliability of the natural-language intake experience.

### Report Sharing Rate

Percentage of generated reports that are opened through their public share URL by another visitor.

This measures the effectiveness of the report-sharing growth loop.

## 3. What I Would Instrument First

I would instrument the following events:

| Event | Purpose |
|---|---|
| `landing_page_viewed` | Measure initial visits |
| `workload_form_started` | Measure form engagement |
| `ai_parse_requested` | Track AI intake usage |
| `ai_parse_succeeded` | Measure parsing success |
| `ai_parse_failed` | Identify parser failures |
| `report_generated` | Track successful reports |
| `report_shared` | Measure sharing activity |
| `lead_submitted` | Measure lead conversion |

Instrumentation should avoid collecting confidential prompt content or unnecessary personal information.

## 4. Direction-Changing Metric

If users frequently start the workload form but fail to generate reports, I would investigate form complexity and missing information requirements.

If reports are generated but rarely shared or followed by qualified leads, I would investigate the usefulness and clarity of the results.

The first priority would be improving report completion and trust rather than increasing raw website traffic.

## 5. Measurement Approach

Metrics should be reviewed weekly.

Initial targets should be treated as hypotheses and adjusted after real user behavior is observed.

No actual usage or conversion figures are claimed in this document. They must be measured after deployment.