import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plane, Menu, X, User } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="navbar glass-panel">
            <div className="container nav-content">
                <Link to="/" className="logo">
                    <Plane className="logo-icon" />
                    <span className="logo-text">SkyGlider</span>
                </Link>

                <div className={`nav-links ${isOpen ? 'active' : ''}`}>
                    <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
                    <Link to="/explore" onClick={() => setIsOpen(false)}>Explore</Link>
                    <Link to="/deals" onClick={() => setIsOpen(false)}>Deals</Link>
                    <Link to="/support" onClick={() => setIsOpen(false)}>Support</Link>
                    <Link to="/login" className="btn-primary mobile-only" onClick={() => setIsOpen(false)}>Sign In</Link>
                </div>

                <div className="nav-actions">
                    <Link to="/login" className="btn-icon">
                        <User size={20} />
                    </Link>
                    <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
