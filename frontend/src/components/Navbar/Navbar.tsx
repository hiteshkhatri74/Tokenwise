import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <header className="navbar">
        <Link to="/" className="navbar-logo">TokenWise <span>.</span></Link>

        <nav className="navbar-links">
            <Link to="/#how-it-works">How it works</Link>
            <Link to="/#features">Features</Link>
        </nav>

        <Link to="/analyze" className="navbar-button">Analyze Workload</Link>
    </header>
  )
}

export default Navbar;