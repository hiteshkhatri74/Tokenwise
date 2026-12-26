import React from 'react';
import './Features.css';

const features = [
    {
        number: '01',
        title: 'Model Comparison',
        description: 'Comapare pricing across multiple AI providers and models to find the right option for your workload.'
    },
    {
        number: '02',
        title: 'Cost Optimization',
        description: 'Discover cost-effective models and optimization opportunities without ignoring your quality requirements.',
    },
    {
        number: '03',
        title: 'Detailed Reports',
        description: 'Understand your current spending, optimized costs, and potential monthly and annual savings.',
    },
];

const Features = () => {
  return (
    <section className="features-section" id='features'>
        <div className="features-heading">
            <span className="section-tag">WHY TOKENWISE</span>
            <h2>Optimize your AI spending</h2>
            <p>Make smarter model choices and get better visibility into your LLM costs.</p>
        </div>

        <div className="features-grid">
            {
                features.map((feature) => (
                    <div className="feature-card" key={feature.number}>
                        <span className="feature-number">{feature.number}</span>
                        <h3>{feature.title}</h3>
                        <p>{feature.description}</p>
                    </div>
                ))
            }
        </div>
    </section>
  )
}

export default Features