
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import './Results.css';
import API_BASE_URL from '../../config/api';

interface Report {
    reportId: string;
    currentMonthlyCost: number;
    optimizedMonthlyCost: number;
    monthlySavings: number;
    annualSavings: number;
    createdAt: string;
}

interface Workload {
    provider: string;
    model: string;
    monthly_requests: number;
    avg_input_tokens: number;
    avg_output_tokens: number;
    task_type: string;
    quality_requirement: string;
}

interface ModelComparison {
    provider: string;
    model: string;
    tier: string;
    qualityTier: string;
    monthlyCost: number;
    pricingSource?: string | null;
}

interface WorkloadResult {
    currentCost: number;
    optimizedCost: number;
    monthlySavings: number;
    annualSavings: number;
    recommendedModel: string | null;
    modelComparisons: ModelComparison[];
    message?: string;
}

interface ApiResponse {
    success: boolean;
    data: {
        report: Report;
        workloads: Workload[];
        workloadResults: WorkloadResult[];
    };
}

const Results: React.FC = () => {
    const { shareToken } = useParams<{ shareToken: string }>();

    const [report, setReport] = useState<Report | null>(null);
    const [workloads, setWorkloads] = useState<Workload[]>([]);
    const [workloadResults, setWorkloadResults] = useState<WorkloadResult[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [email, setEmail] = useState('');
    const [company, setCompany] = useState('');
    const [role, setRole] = useState('');
    const [monthlySpendBand, setMonthlySpendBand] = useState('');
    const [leadMessage, setLeadMessage] = useState('');
    const [leadLoading, setLeadLoading] = useState(false);

    useEffect(() => {
        const fetchReport = async () => {
            try {
                const response = await fetch(
                    `${API_BASE_URL}/api/reports/share/${shareToken}`
                );

                const result: ApiResponse = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error('Unable to load report.');
                }

                setReport(result.data.report);
                setWorkloads(result.data.workloads);
                setWorkloadResults(result.data.workloadResults);
            } catch (err) {
                setError(
                    err instanceof Error ? err.message : 'Something went wrong.'
                );
            } finally {
                setLoading(false);
            }
        };

        if (shareToken) {
            fetchReport();
        }
    }, [shareToken]);

    const formatCurrency = (value: number) =>
        `$${Number(value || 0).toFixed(2)}`;

    if (loading) {
        return <div className="results-message">Loading your report...</div>;
    }

    if (error || !report) {
        return <div className="results-message error-message">
            {error || 'Report not found.'}
        </div>;
    }

    const handleLeadSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setLeadLoading(true);
      setLeadMessage('');

    try {
        const response = await fetch(`${API_BASE_URL}/api/leads`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                reportId: report?.reportId,
                email,
                company,
                role,
                monthlySpendBand,
            }),
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Unable to submit details.');
        }

        setLeadMessage('Thank you! Your details have been submitted successfully.');
        setEmail('');
        setCompany('');
        setRole('');
        setMonthlySpendBand('');
        } catch (error) {
         setLeadMessage(
            error instanceof Error ? error.message : 'Something went wrong.'
         );
        } finally {
         setLeadLoading(false);
        }
        };

    return (
        <section className="results-section">
            <div className="results-container">
                <div className="results-heading">
                    <span className="results-tag">COST ANALYSIS RESULTS</span>
                    <h1>Your AI Cost Optimization Report</h1>
                    <p>Here is how much you can save by optimizing your AI workload.</p>
                </div>

                <div className="summary-grid">
                    <div className="summary-card">
                        <p>Current Monthly Cost</p>
                        <h2>{formatCurrency(report.currentMonthlyCost)}</h2>
                    </div>

                    <div className="summary-card">
                        <p>Optimized Monthly Cost</p>
                        <h2>{formatCurrency(report.optimizedMonthlyCost)}</h2>
                    </div>

                    <div className="summary-card savings-card">
                        <p>Monthly Savings</p>
                        <h2>{formatCurrency(report.monthlySavings)}</h2>
                    </div>

                    <div className="summary-card savings-card">
                        <p>Annual Savings</p>
                        <h2>{formatCurrency(report.annualSavings)}</h2>
                    </div>
                </div>

                <div className="workload-results">
                    <h2>Workload Breakdown</h2>

                    {workloads.map((workload, index) => {
                        const result = workloadResults[index];

                        return (
                            <div className="workload-result-card" key={index}>
                                <h3>Workload {index + 1}</h3>

                                <div className="workload-details">
                                    <p><strong>Provider:</strong> {workload.provider}</p>
                                    <p><strong>Current Model:</strong> {workload.model}</p>
                                    <p><strong>Task Type:</strong> {workload.task_type}</p>
                                    <p><strong>Monthly Requests:</strong> {Number(workload.monthly_requests).toLocaleString()}</p>
                                </div>

                                {result && (
                                    <div className="recommendation-details">
                                        <h4>Recommended Model</h4>

                                        <p className="recommended-model">{result.recommendedModel || 'No suitable model found'}</p>

                                        <div className="cost-comparison">
                                           <p> Current Cost: <strong>{formatCurrency(result.currentCost)}</strong></p>
                                           <p>Optimized Cost:<strong>{formatCurrency(result.optimizedCost)}</strong></p>
                                           <p>Monthly Savings:<strong>{formatCurrency(result.monthlySavings)}</strong></p>
                                        </div>

                                        <h4>Top 3 Model Comparison</h4>

                                       {result.modelComparisons?.length > 0 ? (
                                           <div className="model-comparison-list">
                                               {result.modelComparisons.map((model, modelIndex) => (
                                                    <div className="model-comparison-card" key={`${model.provider}-${model.model}`}>
                                                        <h5>{modelIndex + 1}. {model.model}</h5>
                                                        <p><strong>Provider:</strong> {model.provider}</p>
                                                        <p><strong>Tier:</strong> {model.tier}</p>
                                                        <p><strong>Quality:</strong> {model.qualityTier}</p>
                                                        <p><strong>Estimated Monthly Cost:</strong>{' '}{formatCurrency(model.monthlyCost)}</p>
                                                        {modelIndex === 0 && (
                                                            <span className="best-model-label"> Cheapest Suitable Model</span>
                                                        )}
                                                    </div>
                                                ))} 
                                           </div>
                                         ) : (
                                            <p>No model comparisons available.</p>
                                        )}

                                     {result.message && <p>{result.message}</p>}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="lead-section">
                    <h2>Get More Insights</h2>
                    <p>Share your details to stay informed about AI cost optimization.</p>

                    <form onSubmit={handleLeadSubmit} className="lead-form">
                        <label>Email Address *</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                          />

                          <label>Company</label>
                          <input
                              type="text"
                              value={company}
                              onChange={(e) => setCompany(e.target.value)}
                              placeholder="Company name"
                          />

                          <label>Your Role</label>
                          <input
                             type="text"
                             value={role}
                             onChange={(e) => setRole(e.target.value)}
                             placeholder="e.g. Developer"
                           />

                           <label>Monthly AI Spend</label>
                           <select
                              value={monthlySpendBand}
                              onChange={(e) => setMonthlySpendBand(e.target.value)}
                           >
                               <option value="">Select monthly spend</option>
                               <option value="Under $100">Under $100</option>
                               <option value="$100-$500">$100 - $500</option>
                               <option value="$500-$1,000">$500 - $1,000</option>
                               <option value="$1,000-$5,000">$1,000 - $5,000</option>
                               <option value="Above $5,000">Above $5,000</option>
                            </select>

                            <button type="submit" disabled={leadLoading}>
                                 {leadLoading ? 'Submitting...' : 'Submit Details'}
                             </button>

                            {leadMessage && <p className="lead-message">{leadMessage}</p>}
                    </form>
                </div>

                <div className="results-actions">
                    <Link 
                       to="/analyze"
                       className="analyze-again-button"
                       onClick={() => {
                        localStorage.removeItem('tokenwise_workloads');
                       }}
                    >
                        Analyze Another Workload
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Results;