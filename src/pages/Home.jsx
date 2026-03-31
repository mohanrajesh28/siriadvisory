import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import CircularText from '../components/CircularText';
import '../styles/Home.css';

const Home = () => {
    return (
        <div className="home-page">

            {/* 1. HERO SECTION */}
            <section className="hero">
                <div className="container relative">
                    <CircularText
                        text="STRATEGIC & FINANCIAL ADVISORY · AMSTERDAM · STRATEGIC & FINANCIAL ADVISORY · AMSTERDAM ·"
                        id="heroCircle"
                    >
                        <span className="dot"></span>
                    </CircularText>
                    <div className="hero-content">
                        <h1 className="hero-title">
                            Guiding businesses toward <i>lasting</i> success.
                        </h1>
                        <p className="hero-subtitle">
                            Siri Advisory is a financial consulting group headquartered in Amsterdam.
                            We facilitate companies to cross over and push their horizons through
                            expertise in Strategic Consulting, Corporate Finance, and Post-Merger Integration.
                        </p>
                        <div className="hero-btns">
                            <Link to="/contact" className="btn btn-primary">
                                Schedule a Consultation
                            </Link>
                            <Link to="/services" className="btn btn-ghost">
                                Explore Services <ArrowRight size={12} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. STATS BAR */}
            <section className="stats-bar">
                <div className="container stats-grid">
                    <div className="stat-item">
                        <h3>20<span>+</span></h3>
                        <p>Years combined advisory expertise</p>
                    </div>
                    <div className="stat-item">
                        <h3>150<span>+</span></h3>
                        <p>Clients served globally</p>
                    </div>
                    <div className="stat-item">
                        <h3>3</h3>
                        <p>Core service disciplines</p>
                    </div>
                    <div className="stat-item">
                        <h3>€2B<span>+</span></h3>
                        <p>Total deal value advised & executed</p>
                    </div>
                </div>
            </section>

            {/* 3. ADVISORY BAR (WE ADVISE IN) */}
            <section className="advisory-bar">
                <div className="container advisory-content">
                    <span className="advisory-label">WE ADVISE IN</span>
                    <div className="advisory-items">
                        <span>Strategic Consulting</span>
                        <span className="separator"></span>
                        <span>Corporate Finance</span>
                        <span className="separator"></span>
                        <span>Mergers & Acquisitions</span>
                        <span className="separator"></span>
                        <span>Tax Management</span>
                    </div>
                </div>
            </section>

            {/* 4. PARTNER SECTION */}
            <section className="partner-section section">
                <div className="container partner-grid">
                    <div className="partner-text">
                        <span className="section-label">ABOUT US</span>
                        <h2 className="section-title">
                            A committed partner to every <i>client.</i>
                        </h2>
                        <p className="section-desc">
                            Our expertise in Strategic consulting, Corporate Finance, and Post-Merger Integration
                            guides business houses to achieve their visions. As a responsible business partner,
                            we work side by side with our clients, offering professional objective guidance.
                        </p>
                        <Link to="/about" className="link-with-arrow">
                            Our Full Story <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className="partner-features">
                        <div className="feature-item">
                            <span className="feature-num">01</span>
                            <div>
                                <h4>Partnership First</h4>
                                <p>We work alongside our clients, not just for them — committed for the long term.</p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <span className="feature-num">02</span>
                            <div>
                                <h4>Evidence-Based</h4>
                                <p>Every recommendation is grounded in rigorous data analysis and market intelligence.</p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <span className="feature-num">03</span>
                            <div>
                                <h4>Local Expertise</h4>
                                <p>Deep understanding of European and Indian regional systems, regulations, and cultures.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. CTA SECTION (BOTTOM) */}
            <section className="cta-section">
                <div className="container cta-content">
                    <h2>Ready to take control of your business <i>future?</i></h2>
                    <Link to="/contact" className="btn btn-white">
                        Schedule a Free Consultation
                    </Link>
                </div>
            </section>

        </div>
    );
};

export default Home;
