import React from 'react';
import { Shield, Target, Users, Award } from 'lucide-react';
import '../styles/About.css';

const About = () => {
    return (
        <div className="about-page">

            {/* 1. ABOUT HERO */}
            <section className="about-hero">
                <div className="container relative">
                    <span className="section-label">OUR STORY</span>
                    <h1 className="about-title">
                        Strategic thinking, <i>global</i> perspective.
                    </h1>
                    <div className="about-hero-grid">
                        <p className="hero-large-text">
                            Founded in Amsterdam, Siri Advisory was born from a vision to bridge
                            the gap between complex financial structures and actionable business growth.
                        </p>
                        <p className="hero-sub-text">
                            Today, we are a multi-disciplinary team of experts serving clients across
                            Europe and Asia. We specialize in navigating the intricate landscapes of
                            international finance, mergers, and strategic expansion.
                        </p>
                    </div>
                </div>
            </section>

            {/* 2. CORE VALUES */}
            <section className="values-section section">
                <div className="container">
                    <div className="values-grid">
                        <div className="value-card">
                            <Shield className="value-icon" size={32} />
                            <h3>Integrity</h3>
                            <p>We maintain the highest ethical standards in every engagement, ensuring transparency and trust.</p>
                        </div>
                        <div className="value-card">
                            <Target className="value-icon" size={32} />
                            <h3>Precision</h3>
                            <p>Financial advisory requires absolute accuracy. We leave no stone unturned in our analysis.</p>
                        </div>
                        <div className="value-card">
                            <Users className="value-icon" size={32} />
                            <h3>Collaboration</h3>
                            <p>We don't just advise; we partner. Your success is our primary metric of performance.</p>
                        </div>
                        <div className="value-card">
                            <Award className="value-icon" size={32} />
                            <h3>Excellence</h3>
                            <p>We strive for world-class results in every deal, strategy, and consultation we lead.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. TIMELINE SECTION */}
            <section className="timeline-section section">
                <div className="container">
                    <h2 className="section-title text-center">Our <i>Journey</i></h2>
                    <div className="timeline">
                        <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-date">2018</div>
                            <div className="timeline-content">
                                <h4>Founded in Amsterdam</h4>
                                <p>Siri Advisory starts its journey in the heart of the Dutch financial district.</p>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-date">2020</div>
                            <div className="timeline-content">
                                <h4>Expansion to India</h4>
                                <p>Opening our first international office to serve the growing South Asian market.</p>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-date">2022</div>
                            <div className="timeline-content">
                                <h4>€1B Milestone</h4>
                                <p>Successfully advised and executed deals totaling over 1 Billion Euros.</p>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-date">2024</div>
                            <div className="timeline-content">
                                <h4>New Headquarters</h4>
                                <p>Moving to our state-of-the-art office in the Zuidas business district.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default About;
