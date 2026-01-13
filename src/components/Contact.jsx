import React from 'react'

const Contact = () => {
    return (
        <div className="py-5">
            <div className="row justify-content-center">
                <div className="col-lg-11">
                    <div className="bg-white rounded-5 shadow-premium overflow-hidden fade-in-up">
                        <div className="row g-0">
                            <div className="col-md-5">
                                <div className="contact-sidebar">
                                    <h2 className="display-5 fw-bold mb-4">Get in <span style={{ color: 'rgba(255,255,255,0.8)' }}>Touch</span></h2>
                                    <p className="mb-5 opacity-90">Have a question? We'd love to hear from you. Our team is dedicated to providing the best support.</p>

                                    <div className="contact-info-item">
                                        <div className="contact-icon-box">📍</div>
                                        <div>
                                            <h6 className="mb-0 fw-bold">Visit Us</h6>
                                            <small className="opacity-75">123 Design Street, Creative District, NY</small>
                                        </div>
                                    </div>
                                    <div className="contact-info-item">
                                        <div className="contact-icon-box">📧</div>
                                        <div>
                                            <h6 className="mb-0 fw-bold">Email Support</h6>
                                            <small className="opacity-75">hello@shoply.com</small>
                                        </div>
                                    </div>
                                    <div className="contact-info-item">
                                        <div className="contact-icon-box">📞</div>
                                        <div>
                                            <h6 className="mb-0 fw-bold">Call Center</h6>
                                            <small className="opacity-75">+1 (555) 000-1234</small>
                                        </div>
                                    </div>

                                    <div className="mt-auto pt-5 d-flex gap-3">
                                        <div className="contact-icon-box" style={{ width: '40px', height: '40px' }}><i className="bi bi-facebook"></i></div>
                                        <div className="contact-icon-box" style={{ width: '40px', height: '40px' }}><i className="bi bi-twitter-x"></i></div>
                                        <div className="contact-icon-box" style={{ width: '40px', height: '40px' }}><i className="bi bi-instagram"></i></div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-7 p-4 p-lg-5">
                                <form className="p-2">
                                    <h3 className="fw-bold mb-4">Send us a message</h3>
                                    <div className="row g-4">
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold small text-muted">Full Name</label>
                                            <input type="text" className="form-control" placeholder="John Doe" />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold small text-muted">Email Address</label>
                                            <input type="email" className="form-control" placeholder="john@example.com" />
                                        </div>
                                        <div className="col-12">
                                            <label className="form-label fw-bold small text-muted">Subject</label>
                                            <select className="form-select form-control">
                                                <option>Inquiry</option>
                                                <option>Support</option>
                                                <option>Feedback</option>
                                            </select>
                                        </div>
                                        <div className="col-12">
                                            <label className="form-label fw-bold small text-muted">Message</label>
                                            <textarea className="form-control" rows="5" placeholder="Tell us more about your request..."></textarea>
                                        </div>
                                        <div className="col-12 pt-3">
                                            <button type="submit" className="btn-premium w-100 py-3 rounded-4">
                                                Send Message
                                                <i className="bi bi-send ms-2"></i>
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" />
        </div>
    )
}

export default Contact
