import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
        <div className="footer-content">
            <div className="footer-logo">TokenWise <span>.</span></div>
            <p>Make smarter AI model choices. Optimize your LLM spending.</p>
            <span className="footer-copyright"> © {new Date().getFullYear()} TokenWise. All rights reserved.</span>
        </div>
    </footer>
  )
}

export default Footer