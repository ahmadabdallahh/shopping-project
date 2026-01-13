import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
    return (
        <div className="hero-content">
            <div className="row g-5 align-items-center">
                <div className="col-lg-6 fade-in-up">
                    <span className="hero-subtitle">New Season Arrival</span>
                    <h1 className="hero-title">
                        Discover Your <span className="text-brand">Signature</span> Style.
                    </h1>
                    <p className="lead text-muted mb-5">
                        Experience the next level of curated shopping. Explore our exclusive collection of premium products designed to elevate your lifestyle.
                    </p>

                    <div className="d-flex flex-wrap gap-4 mb-5">
                        <Link to="/products" className="btn-premium">
                            Shop Collection
                            <i className="bi bi-arrow-right ms-2"></i>
                        </Link>
                        <Link to="/about" className="btn btn-outline-dark rounded-4 px-5 py-3 fw-bold">
                            Our Story
                        </Link>
                    </div>

                    <div className="row g-4 pt-4 border-top">
                        <div className="col-auto">
                            <div className="text-start">
                                <h3 className="mb-0">12K+</h3>
                                <small className="text-muted fw-bold">Active Users</small>
                            </div>
                        </div>
                        <div className="col-auto border-start ps-4">
                            <div className="text-start">
                                <h3 className="mb-0">200+</h3>
                                <small className="text-muted fw-bold">Premium Brands</small>
                            </div>
                        </div>
                        <div className="col-auto border-start ps-4">
                            <div className="text-start">
                                <h3 className="mb-0">4.9</h3>
                                <small className="text-muted fw-bold">Customer Rating</small>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-lg-6 fade-in-up delay-2 d-none d-lg-block">
                    <div className="hero-image-container">
                        <div className="hero-image-card">
                            <img
                                src="https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg"
                                alt="Featured Product"
                                className="img-fluid"
                                style={{ maxHeight: '420px', filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.12))' }}
                            />
                        </div>
                        {/* Abstract Decorative elements */}
                        <div style={{
                            position: 'absolute',
                            top: '-20px',
                            right: '-20px',
                            width: '120px',
                            height: '120px',
                            background: 'var(--primary-gradient)',
                            borderRadius: '24px',
                            zIndex: -1,
                            opacity: 0.1
                        }}></div>
                    </div>
                </div>
            </div>

            {/* Bootstrap Icons */}
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" />
        </div>
    )
}

export default Home
