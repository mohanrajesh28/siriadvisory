import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram } from 'lucide-react';
import '../styles/Footer.css';


const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-grid">

                <div className="footer-col brand-col">
                    <Link to="/" className="footer-logo">
                        SIRI <span>ADVISORY</span>
                    </Link>
                    <p className="footer-tagline">
                        Guiding businesses toward lasting success through strategic and financial expertise.
                    </p>
                    <div className="social-links">
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                            <Linkedin size={20} />
                        </a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                            <Twitter size={20} />
                        </a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                            <Instagram size={20} />
                        </a>
                    </div>
                </div>

                {/* Column 2: Navigate */}
                <div className="footer-col">
                    <h4>Navigate</h4>
                    <ul className="footer-links">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/services">Services</Link></li>
                        <li><Link to="/industries">Industries</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>

                {/* Column 3: Company */}
                <div className="footer-col">
                    <h4>Company</h4>
                    <ul className="footer-links">
                        <li><Link to="/about">Our Story</Link></li>
                        <li><Link to="/about">The Team</Link></li>
                        <li><Link to="/contact">Careers</Link></li>
                        <li><Link to="/contact">Privacy Policy</Link></li>
                    </ul>
                </div>

                {/* Column 4: Contact */}
                <div className="footer-col contact-col">
                    <h4>Contact</h4>
                    <div className="footer-contact-item">
                        <Mail size={16} />
                        <span>contact@siriadvisory.com</span>
                    </div>
                    <div className="footer-contact-item">
                        <Phone size={16} />
                        <span>+31 (0) 20 123 4567</span>
                    </div>
                    <div className="footer-contact-item">
                        <MapPin size={16} />
                        <span>Amsterdam, Netherlands</span>
                    </div>
                </div>

            </div>

            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} Siri Advisory. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
