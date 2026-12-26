import React from 'react';
import './CostOverview.css';

const CostOverview = () => {
  return (
    <div className="cost-overview">
        <div className="cost-card">

            <div className="cost-card-header">
                <h3>Monthly Cost Overview</h3>
                <span className="demo-badge">Demo</span>
            </div>

            <div className="cost-item">
                <span>Current spending</span>
                <strong>$1,250</strong>
            </div>

            <div className="cost-item">
                <span>Optimized spending</span>
                <strong className="optimized-cost">$420</strong>
            </div>

            <div className="savings-box">
                <p>Potential monthly savings</p>
                <h2>$830</h2>
                <span>66.4% estimated reduction</span>
            </div>
        </div>
    </div>
  );
}

export default CostOverview