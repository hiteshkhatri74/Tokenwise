import { useEffect, useState } from 'react';
import './WorkloadForm.css';

interface Workload {
    id: number;
    provider: string;
    model: string;
    monthlyRequests: string;
    avgInputTokens: string;
    avgOutputTokens: string;
    taskType: string;
    qualityRequirement: string;
    repeatedPrefixShare: string;
    batchEligibleShare: string;
}

interface Model {
    provider: string;
    model: string;
    tier: string;
    qualityTier: string;
    taskType: string[];
}

const createWorkload = (id: number):Workload => ({
    id,
    provider:'',
    model: '',
    monthlyRequests: '',
    avgInputTokens:'',
    avgOutputTokens: '',
    taskType: 'chat',
    qualityRequirement: 'good enough is fine',
    repeatedPrefixShare: '0',
    batchEligibleShare: '0',
});

const WorkloadForm = () => {
    const [workloads, setWorkloads] = useState<Workload[]>(() => {
        try {
            const savedWorkloads = localStorage.getItem('tokenwise_workloads');

            return savedWorkloads ? JSON.parse(savedWorkloads) : [createWorkload(1)];
        }
        catch {
            return [createWorkload(1)];
        }
    });

    const [models, setModels] = useState<Model[]>([]);
    const [modelsLoading, setModelsLoading] = useState(true);
    const [modelsError, setModelsError] = useState('');

    useEffect(() => {
        const fetchModels = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/models');

                if(!response.ok){
                    throw new Error('Failed to fetch models');
                }

                const data = await response.json();
                setModels(data.models);
            }
            catch(error){
                setModelsError('Unable to load models. Please try again');
            }
            finally{
                setModelsLoading(false);
            }
        };

        fetchModels();
    },[]);

    useEffect(() => {
        localStorage.setItem('tokenwise_workloads', JSON.stringify(workloads));
    }, [workloads]);

    const validateWorkloads = () => {
        for(let i=0;i<workloads.length;i++){
            const workload = workloads[i];

            if(!workload.provider || !workload.model.trim() || !workload.monthlyRequests || !workload.avgInputTokens || !workload.avgOutputTokens){
                alert(`Please complete all required fields in Workload ${i+1}.`);
                return false;
            }

            if(Number(workload.monthlyRequests) <= 0 || Number(workload.avgInputTokens) < 0 || Number(workload.avgOutputTokens) < 0){
                alert(`Please enter valid token and request values in Workload ${i+1}.`);
                return false;
            }

            const PrefixShare = Number(workload.repeatedPrefixShare);

            if(PrefixShare < 0 || PrefixShare > 100){
                alert(`Repeated Input Prefix must be between 0 and 100 in Workload ${i+1}.`);
                return false;
            }

            const batchShare = Number(workload.batchEligibleShare);

            if(batchShare < 0 || batchShare > 100){
                alert(`Batch eligible share must be between 0 and 100 in workload ${i+1}.`);
                return false;
            }
        }

        return true;
    };

    const addWorkload = () => {
        setWorkloads((previous) => [
            ...previous,
            createWorkload(Date.now())
        ]);
    };

    const removeWorkload = (id: number) => {
        setWorkloads((previous) => previous.filter((workload) => workload.id !== id));
    };

    const updateWorkload = (id: number, field: keyof Workload, value: string | boolean) => {
        setWorkloads((previous) => previous.map((workload) => workload.id === id ? {...workload, [field]: value} : workload));
    }

    const handleCalculate = () => {
        const isValid = validateWorkloads();

        if(!isValid){
            return;
        }

        console.log('Validated Workloads:', workloads);
        alert('Worked details validated successfully!');
    }

  return (
    <section className="workload-section" id='analyze'>
        <div className="workload-heading">
            <span className="section-tag">COST ANALYSIS</span>
            <h2>Tell us about your AI workload</h2>
            <p>Enter your current AI usage details to discover potential cost savings.</p>
        </div>

        <div className="workload-container">
            {
                workloads.map((workload, index) => (
                    <div className="workload-card" key={workload.id}>
                        <div className="workload-card-header">
                            <h3>Workload {index + 1}</h3>

                            { workloads.length > 1 && (
                                <button 
                                   type='button'
                                   className="remove-workload"
                                   onClick={() => removeWorkload(workload.id)}
                                >
                                    Remove
                                </button>
                            )}
                        </div>

                        <div className="form-grid">
                            <div className="form-group">
                                <label>AI Provider</label>
                                <select 
                                   value={workload.provider}
                                   onChange={(event) => {
                                    updateWorkload(workload.id, 'provider', event.target.value);
                                    updateWorkload(workload.id, 'model', '');
                                   }}
                                >
                                    <option value="">Select provider</option>
                                    <option value="OpenAI">OpenAI</option>
                                    <option value="Anthropic">Anthropic</option>
                                    <option value="Google">Google</option>
                                    <option value="Mistral">Mistral</option>
                                    <option value="DeepSeek">DeepSeek</option>
                                    <option value="Groq">Groq</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Current Model</label>

                                <select 
                                   value={workload.model}
                                   disabled={!workload.provider || modelsLoading}
                                   onChange={(event) => updateWorkload(workload.id, 'model', event.target.value)}
                                >
                                    <option value="">
                                        {!workload.provider ? 'Select provider first' : modelsLoading ? 'Loading models...' : 'Select model'}
                                    </option>

                                    {models
                                         .filter((item) => item.provider === workload.provider)
                                         .map((item) => (
                                            <option key={item.model} value={item.model}>
                                                {item.model} ({item.tier})
                                            </option>
                                         ))
                                    }
                                </select>

                                {modelsError && (
                                    <small className='error-message'>{modelsError}</small>
                                )}
                            </div>

                            <div className="form-group">
                                <label>Monthly Requests</label>
                                <input 
                                   type="number"
                                   min="1"
                                   placeholder='e.g. 10000'
                                   value={workload.monthlyRequests}
                                   onChange={(event) => updateWorkload(workload.id, 'monthlyRequests', event.target.value)}
                                />
                            </div>

                            <div className="form-group">
                                <label>Average Input Tokens</label>
                                <input 
                                   type="number" 
                                   min="0"
                                   placeholder='e.g. 1000'
                                   value={workload.avgInputTokens}
                                   onChange={(event) => updateWorkload(workload.id, 'avgInputTokens', event.target.value)}
                                />
                            </div>

                            <div className="form-group">
                                <label>Average Output Tokens</label>
                                <input 
                                   type="text" 
                                   min="0"
                                   placeholder='e.g. 500'
                                   value={workload.avgOutputTokens}
                                   onChange={(event) => updateWorkload(workload.id, 'avgOutputTokens', event.target.value)}
                                />
                            </div>

                            <div className="form-group">
                                <label>Task Type</label>
                                <select
                                   value={workload.taskType}
                                   onChange={(event) => updateWorkload(workload.id,'taskType', event.target.value)}
                                >
                                    <option value="chat">Chat</option>
                                    <option value="classification/extraction">Classification / Extraction</option>
                                    <option value="summarization">Summarization</option>
                                    <option value="code generation">Code Generation</option>
                                    <option value="RAG/Q&A">RAG / Q&A</option>
                                    <option value="agentic/multi-step">Agentic / Multi-step</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Quality Requirement</label>
                                <select
                                    value={workload.qualityRequirement}
                                    onChange={(event) => updateWorkload(workload.id, 'qualityRequirement', event.target.value)}
                                >
                                    <option value="must stay frontier">Must stay frontier</option>
                                    <option value="good enough is fine">Good enough is fine</option>
                                    <option value="cheapest that works">Cheapest that works</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Repeated Input Prefix (%)</label>
                                <input 
                                    type="number"
                                    min="0"
                                    max="100"
                                    placeholder='e.g. 30'
                                    value={workload.repeatedPrefixShare}
                                    onChange={(event) => updateWorkload(workload.id, 'repeatedPrefixShare', event.target.value)}
                                />
                            </div>
                        </div>

                        <div className="form-group batch-share-field">
                            <label>Share of Requests That Can Wait Up to 24 Hours (%)</label>

                            <input 
                                type="number"
                                min="0"
                                max="100"
                                placeholder='e.g. 40'
                                value={workload.batchEligibleShare}
                                onChange={(event) => updateWorkload(workload.id, 'batchEligibleShare', event.target.value)}
                            />
                        </div>
                    </div>
                ))
            }

            <button 
                type='button'
                className="add-workload-button"
                onClick={addWorkload}
            >
                + Add Another Workload
            </button>

            <button 
                type='button'
                className="calculate-button"
                onClick={handleCalculate}
            >
                Calculate AI Cost
            </button>
        </div>
    </section>
  );
}

export default WorkloadForm;