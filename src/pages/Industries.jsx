import React from 'react';
import { Laptop, HeartPulse, Landmark, Factory, ShoppingBag, Building2 } from 'lucide-react';
import '../styles/Industries.css';

const Industries = () => {
    return (
        <div className="industries-page">

            {/* 1. INDUSTRIES HERO */}
            <section className="industries-hero">
                <div className="container relative">
                    <span className="section-label">OUR FOCUS</span>
                    <h1 className="industries-title">
                        Deep expertise in the sectors that <i>drive</i> the economy.
                    </h1>
                    <p className="industries-subtitle">
                        We don't just understand finance; we understand the unique dynamics,
                        regulations, and challenges of the industries our clients operate in.
                    </p>
                </div>
            </section>

            {/* 2. INDUSTRIES GRID */}
            <section className="industries-grid-section section">
                <div className="container">
                    <div className="industries-grid">

                        <div className="industry-card">
                            <Laptop className="industry-icon" size={40} />
                            <h3>Technology & SaaS</h3>
                            <p>Navigating high-growth cycles, capital raising, and international scaling for tech innovators.</p>
                        </div>

                        <div className="industry-card">
                            <HeartPulse className="industry-icon" size={40} />
                            <h3>Healthcare & Life Sciences</h3>
                            <p>Strategic advisory for biotech, pharma, and medtech companies facing complex regulatory paths.</p>
                        </div>

                        <div className="industry-card">
                            <Landmark className="industry-icon" size={40} />
                            <h3>Financial Services</h3>
                            <p>Deep expertise in banking, insurance, and asset management in the evolving digital landscape.</p>
                        </div>

                        <div className="industry-card">
                            <Factory className="industry-icon" size={40} />
                            <h3>Manufacturing & Industrial</h3>
                            <p>Optimizing supply chains, operational efficiency, and M&A for the industrial sector.</p>
                        </div>

                        <div className="industry-card">
                            <ShoppingBag className="industry-icon" size={40} />
                            <h3>Consumer & Retail</h3>
                            <p>Guiding brands through e-commerce transitions, retail expansion, and consumer trend shifts.</p>
                        </div>

                        <div className="industry-card">
                            <Building2 className="industry-icon" size={40} />
                            <h3>Real Estate & Infrastructure</h3>
                            <p>Financial structuring and strategic planning for large-scale urban and commercial developments.</p>
                        </div>

                    </div>
                </div>
            </section>

            {/* 3. EXPERTISE CALLOUT */}
            <section className="expertise-callout section">
                <div className="container callout-box">
                    <div className="callout-text">
                        <h2>Cross-border <i>expertise.</i></h2>
                        <p>
                            Our unique position with offices in Amsterdam and India allows us to
                            facilitate seamless cross-border transactions and market entries
                            between Europe and Asia.
                        </p>
                    </div>
                    <div className="callout-stats">
                        <div className="mini-stat">
                            <span>15+</span>
                            <p>Countries Reached</p>
                        </div>
                        <div className="mini-stat">
                            <span>50+</span>
                            <p>Cross-border Deals</p>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Industries;
