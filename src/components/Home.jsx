import { Link } from 'react-router-dom'

const Home = () => {
    return (
        <div className="hero-content">
            <div className="row g-5 align-items-center">
                <div className="col-lg-6 fade-in-up">
                    <span className="hero-subtitle">{"New Season Arrival".toUpperCase()}</span>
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
                                <h3 className="mb-0">5K+</h3>
                                <small className="text-muted fw-bold">Active Users</small>
                            </div>
                        </div>

                        <div className="col-auto border-start ps-4">
                            <div className="text-start">
                                <h3 className="mb-0">100+</h3>
                                <small className="text-muted fw-bold">Premium Brands</small>
                            </div>
                        </div>

                        <div className="col-auto border-start ps-4">
                            <div className="text-start">
                                <h3 className="mb-0">4.6</h3>
                                <small className="text-muted fw-bold">Customer Rating</small>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-lg-6 fade-in-up delay-2 d-none d-lg-block">
                    <div className="hero-image-container">
                        <div className="hero-image-card">
                            <img
                                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                alt="Featured Product"
                                className="img-fluid hero-image"
                            />
                        </div>
                        {/* Abstract Decorative elements */}
                        <div className="hero-decorative-element"></div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
