import React from "react";
import { Link } from "react-router-dom";
import '../styles/Navbar.css';
const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="container nav-container">
                <Link to="/" className="logo">
                    Siri <span>Advisory</span>
                </Link>
                <div className="nav-links">
                    <Link to="/" className="nav-item">Home</Link>
                    <Link to="/services" className="nav-item">Services</Link>
                    <Link to="/industries" className="nav-item">Industries</Link>
                    <Link to="/about" className="nav-item">About</Link>
                    <Link to="/contact" className="btn btn-primary nav-contact-btn">Contact Us</Link>
                </div>
            </div>
        </nav>
    );
};
export default Navbar;
