import React from 'react';
import { Briefcase, TrendingUp, PieChart, ShieldCheck } from 'lucide-react';
import '../styles/Services.css';

const Services = () => {
    return (
        <div className="services-page">

            {/* 1. SERVICES HERO */}
            <section className="services-hero">
                <div className="container">
                    <span className="section-label">OUR EXPERTISE</span>
                    <h1 className="services-title">
                        Comprehensive solutions for <i>complex</i> challenges.
                    </h1>
                    <p className="services-subtitle">
                        We provide high-level strategic and financial guidance to help businesses
                        navigate growth, transitions, and international expansion.
                    </p>
                </div>
            </section>

            {/* 2. SERVICES GRID */}
            <section className="services-grid-section section">
                <div className="container">
                    <div className="services-main-grid">

                        {/* Service 1 */}
                        <div className="service-detail-card">
                            <div className="service-icon-box">
                                <Briefcase size={32} />
                            </div>
                            <div className="service-info">
                                <h3>Strategic Consulting</h3>
                                <p>We help you define your path to success through rigorous analysis and market intelligence.</p>
                                <ul className="service-list">
                                    <li>Market Entry Strategy</li>
                                    <li>Growth & Expansion Planning</li>
                                    <li>Operational Excellence</li>
                                    <li>Business Model Innovation</li>
                                </ul>
                            </div>
                        </div>

                        {/* Service 2 */}
                        <div className="service-detail-card">
                            <div className="service-icon-box">
                                <TrendingUp size={32} />
                            </div>
                            <div className="service-info">
                                <h3>Corporate Finance</h3>
                                <p>Optimizing your capital structure and securing the funding needed for your next leap.</p>
                                <ul className="service-list">
                                    <li>Capital Raising (Equity & Debt)</li>
                                    <li>Financial Modeling & Valuation</li>
                                    <li>Working Capital Management</li>
                                    <li>IPO Readiness</li>
                                </ul>
                            </div>
                        </div>

                        {/* Service 3 */}
                        <div className="service-detail-card">
                            <div className="service-icon-box">
                                <PieChart size={32} />
                            </div>
                            <div className="service-info">
                                <h3>Mergers & Acquisitions</h3>
                                <p>Navigating the complexities of deals to ensure maximum value and smooth transitions.</p>
                                <ul className="service-list">
                                    <li>Buy-side & Sell-side Advisory</li>
                                    <li>Due Diligence Coordination</li>
                                    <li>Post-Merger Integration (PMI)</li>
                                    <li>Joint Venture Structuring</li>
                                </ul>
                            </div>
                        </div>

                        {/* Service 4 */}
                        <div className="service-detail-card">
                            <div className="service-icon-box">
                                <ShieldCheck size={32} />
                            </div>
                            <div className="service-info">
                                <h3>Tax & Regulatory</h3>
                                <p>Ensuring compliance while optimizing your tax position in international markets.</p>
                                <ul className="service-list">
                                    <li>International Tax Structuring</li>
                                    <li>Transfer Pricing Advisory</li>
                                    <li>Regulatory Compliance</li>
                                    <li>Risk Management</li>
                                </ul>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* 3. PROCESS SECTION */}
            <section className="process-section section">
                <div className="container">
                    <h2 className="section-title text-center">How We <i>Work</i></h2>
                    <div className="process-grid">
                        <div className="process-step">
                            <span className="step-num">01</span>
                            <h4>Discovery</h4>
                            <p>We start by deeply understanding your business, challenges, and goals.</p>
                        </div>
                        <div className="process-step">
                            <span className="step-num">02</span>
                            <h4>Analysis</h4>
                            <p>Our team performs rigorous data analysis and market research.</p>
                        </div>
                        <div className="process-step">
                            <span className="step-num">03</span>
                            <h4>Strategy</h4>
                            <p>We develop a customized roadmap with actionable recommendations.</p>
                        </div>
                        <div className="process-step">
                            <span className="step-num">04</span>
                            <h4>Execution</h4>
                            <p>We work alongside you to implement the strategy and ensure results.</p>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Services;
