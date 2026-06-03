import React from 'react';
import { Twitter, Instagram, Facebook } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-section">
                    <h3>SkyGlider</h3>
                    <p>Experience the future of flight booking with our premium service.</p>
                </div>
                <div className="footer-section">
                    <h4>Links</h4>
                    <a href="#">About Us</a>
                    <a href="#">Destinations</a>
                    <a href="#">Careers</a>
                </div>
                <div className="footer-section">
                    <h4>Support</h4>
                    <a href="#">Help Center</a>
                    <a href="#">Contact Us</a>
                    <a href="#">Privacy Policy</a>
                </div>
                <div className="footer-section">
                    <h4>Follow Us</h4>
                    <div className="social-links">
                        <a href="#"><Twitter size={20} /></a>
                        <a href="#"><Instagram size={20} /></a>
                        <a href="#"><Facebook size={20} /></a>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2024 SkyGlider. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
