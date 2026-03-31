import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import CircularText from '../components/CircularText';
import '../styles/Contact.css';

const Contact = () => {
    return (
        <div className="contact-page">

            {/* 1. CONTACT HERO */}
            <section className="contact-hero">
                <div className="container relative">
                    <CircularText id="circlePathContact" />
                    <h1 className="contact-title">
                        Let's discuss your business <i>future.</i>
                    </h1>
                    <p className="contact-subtitle">
                        Whether you're looking for strategic guidance, financial advisory, or
                        M&A support, our team is ready to help you navigate your next move.
                    </p>
                </div>
            </section>

            {/* 2. CONTACT CONTENT */}
            <section className="contact-content-section section">
                <div className="container contact-grid">

                    {/* Contact Form */}
                    <div className="contact-form-container">
                        <h2 className="form-title">Send us a <i>message</i></h2>
                        <form className="contact-form">
                            <div className="form-group">
                                <label htmlFor="name">Full Name</label>
                                <input type="text" id="name" placeholder="John Doe" required />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <input type="email" id="email" placeholder="john@company.com" required />
                            </div>
                            <div className="form-group">
                                <label htmlFor="subject">Subject</label>
                                <select id="subject">
                                    <option value="strategic">Strategic Consulting</option>
                                    <option value="finance">Corporate Finance</option>
                                    <option value="ma">Mergers & Acquisitions</option>
                                    <option value="other">Other Inquiry</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label htmlFor="message">How can we help?</label>
                                <textarea id="message" rows="5" placeholder="Tell us about your project..."></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary submit-btn">
                                Send Message <Send size={18} />
                            </button>
                        </form>
                    </div>

                    {/* Contact Info & Offices */}
                    <div className="contact-info-container">
                        <div className="info-block">
                            <h3>Contact Details</h3>
                            <div className="info-item">
                                <Mail className="info-icon" size={20} />
                                <div>
                                    <p className="info-label">Email Us</p>
                                    <p className="info-value">contact@siriadvisory.com</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <Phone className="info-icon" size={20} />
                                <div>
                                    <p className="info-label">Call Us</p>
                                    <p className="info-value">+31 (0) 20 123 4567</p>
                                </div>
                            </div>
                        </div>

                        <div className="offices-block">
                            <h3>Our Offices</h3>
                            <div className="office-item">
                                <MapPin className="info-icon" size={20} />
                                <div>
                                    <p className="office-city">Amsterdam, NL</p>
                                    <p className="office-address">Zuidas Business District, 1082 MS Amsterdam</p>
                                </div>
                            </div>
                            <div className="office-item">
                                <MapPin className="info-icon" size={20} />
                                <div>
                                    <p className="office-city">Gurgaon, IN</p>
                                    <p className="office-address">Cyber City, Phase II, Gurgaon, Haryana 122002</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

        </div>
    );
};

export default Contact;
