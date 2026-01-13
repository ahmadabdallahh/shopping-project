import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <footer className="footer-custom">
            <div className="container-custom">
                <div className="row g-5">
                    <div className="col-lg-4">
                        <Link className="navbar-brand d-flex align-items-center mb-4" to="/">
                            <span className="brand-icon" style={{ width: '36px', height: '36px', fontSize: '1rem' }}>S</span>
                            <span className="brand-text" style={{ fontSize: '1.4rem' }}>SHOP<span className="text-brand">LY</span></span>
                        </Link>
                        <p className="text-muted mb-4 pe-lg-5" style={{ fontSize: '0.95rem' }}>
                            Elevating your lifestyle through curated collections and premium quality. Experience shopping redesigned.
                        </p>
                        <div className="d-flex gap-3">
                            <a href="#" className="contact-icon-box" style={{ width: '36px', height: '36px', fontSize: '1rem', background: 'var(--border)' }}><i className="bi bi-facebook text-dark"></i></a>
                            <a href="#" className="contact-icon-box" style={{ width: '36px', height: '36px', fontSize: '1rem', background: 'var(--border)' }}><i className="bi bi-instagram text-dark"></i></a>
                            <a href="#" className="contact-icon-box" style={{ width: '36px', height: '36px', fontSize: '1rem', background: 'var(--border)' }}><i className="bi bi-twitter-x text-dark"></i></a>
                        </div>
                    </div>

                    <div className="col-6 col-md-3 col-lg-2">
                        <h6 className="fw-bold mb-4">Quick Links</h6>
                        <ul className="list-unstyled d-flex flex-column gap-3">
                            <li><Link to="/" className="footer-link">Home</Link></li>
                            <li><Link to="/products" className="footer-link">Collections</Link></li>
                            <li><Link to="/about" className="footer-link">Our Story</Link></li>
                            <li><Link to="/contact" className="footer-link">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div className="col-6 col-md-3 col-lg-2">
                        <h6 className="fw-bold mb-4">Support</h6>
                        <ul className="list-unstyled d-flex flex-column gap-3">
                            <li><a href="#" className="footer-link">Terms of Service</a></li>
                            <li><a href="#" className="footer-link">Privacy Policy</a></li>
                            <li><a href="#" className="footer-link">Shipping & Returns</a></li>
                            <li><a href="#" className="footer-link">Flash Sales</a></li>
                        </ul>
                    </div>

                    <div className="col-lg-4">
                        <h6 className="fw-bold mb-4">Stay Connected</h6>
                        <p className="text-muted small mb-4">Join our exclusive newsletter list and get 10% off your first luxury purchase.</p>
                        <div className="input-group mb-2">
                            <input type="email" className="form-control bg-light border-0" placeholder="your@email.com" />
                            <button className="btn btn-dark px-4 fw-bold">Join</button>
                        </div>
                        <small className="text-muted" style={{ fontSize: '0.75rem' }}>We respect your privacy. No spam, ever.</small>
                    </div>
                </div>

                <div className="mt-5 pt-5 border-top d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
                    <p className="text-muted small mb-0">&copy; {new Date().getFullYear()} SHOPLY International Inc. All rights reserved.</p>
                    <div className="d-flex gap-4">
                        <span className="text-muted small">Design by Antigravity</span>
                        <span className="text-muted small">Crafted with ❤️</span>
                    </div>
                </div>
            </div>

            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" />
        </footer>
    )
}

export default Footer
