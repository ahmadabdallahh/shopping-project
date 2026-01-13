import React, { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar navbar-expand-lg sticky-top navbar-custom ${scrolled ? 'glass shadow-sm py-2' : 'py-4'}`}>
            <div className="container-custom d-flex justify-content-between align-items-center">
                <Link className="navbar-brand d-flex align-items-center" to="/">
                    <span className="brand-icon">S</span>
                    <span className="brand-text">SHOP<span className="text-brand">LY</span></span>
                </Link>

                <button
                    className="navbar-toggler border-0 shadow-none"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
                    <ul className="navbar-nav align-items-center gap-2">
                        <li className="nav-item">
                            <NavLink className={({ isActive }) => `nav-link nav-link-custom ${isActive ? 'active-link' : ''}`} to="/">Home</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className={({ isActive }) => `nav-link nav-link-custom ${isActive ? 'active-link' : ''}`} to="/products">Products</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className={({ isActive }) => `nav-link nav-link-custom ${isActive ? 'active-link' : ''}`} to="/about">About</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className={({ isActive }) => `nav-link nav-link-custom ${isActive ? 'active-link' : ''}`} to="/contact">Contact</NavLink>
                        </li>
                        <li className="nav-item ms-lg-3">
                            <button className="btn btn-dark rounded-pill px-4 py-2 fw-bold d-flex align-items-center gap-2" style={{ fontSize: '0.9rem' }}>
                                <i className="bi bi-person-fill"></i>
                                Login
                            </button>
                        </li>
                    </ul>
                </div>
            </div>

            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" />
        </nav>
    )
}

export default Navbar
