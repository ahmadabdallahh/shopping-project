import React from 'react'

const About = () => {
    return (
        <div className="py-5 fade-in-up">
            <div className="detail-card">
                <div className="row g-5 align-items-center">
                    <div className="col-lg-6">
                        <span className="hero-subtitle">Our Story</span>
                        <h2 className="display-4 fw-bold mb-4">Redefining <span className="text-brand">Shopping</span></h2>
                        <p className="lead text-muted mb-4">
                            Started in 2026, SHOPLY was born from a vision to bring high-end design and premium quality to everyone, everywhere.
                        </p>
                        <p className="text-muted mb-5">
                            We believe that every product tells a story. Our team of curators travels the globe to find exceptional pieces that combine form and function. We don't just sell products; we deliver experiences that elevate your everyday life.
                        </p>

                        <div className="row g-4">
                            <div className="col-6">
                                <h4 className="fw-bold mb-1">Authenticity</h4>
                                <p className="small text-muted">A project built on trust and 100% genuine products.</p>
                            </div>
                            <div className="col-6">
                                <h4 className="fw-bold mb-1">Innovation</h4>
                                <p className="small text-muted">Constantly evolving to provide the best user experience.</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-6">
                        <div className="hero-image-container">
                            <img
                                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                                className="img-fluid rounded-5 shadow-lg"
                                alt="Our Team"
                                style={{ transform: 'rotate(2deg)' }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About
