import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
        <div className="hero-content">
            <span className="hero-tag">LLM COST OPTIMIZER</span>
            <h1>Stop overpaying for <span>AI APIs.</span></h1>

            <p>Find the most cost-effective AI models for your workload.Compare providers, optimize token usage, and reduce your monthly LLM spending.</p>
            <a href="#analyze" className="hero-button">Optimize My Costs →</a>

            <div className="hero-note">Free analysis · No credit card required</div>
        </div>
    </section>
  )
}

export default Hero