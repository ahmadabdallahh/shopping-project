import axios from 'axios';
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const getProducts = async () => {
        try {
            setLoading(true);
            const response = await axios.get("https://fakestoreapi.com/products")
            setProducts(response.data)
        } catch (error) {
            console.error("Error fetching products:", error)
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getProducts()
    }, []);

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        )
    }

    return (
        <div className="py-5">
            <div className="text-center mb-5 fade-in-up">
                <span className="hero-subtitle mb-2">Our Collection</span>
                <h2 className="display-4 fw-bold">Explore <span className="text-brand">Trends</span></h2>
                <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
                    Carefully selected items that combine quality craftmanship with modern aesthetic.
                </p>
            </div>

            <div className='row g-4'>
                {products.map((item, index) => (
                    <div key={item.id} className={`col-12 col-sm-6 col-md-4 col-lg-3 fade-in-up`} style={{ animationDelay: `${index * 0.05}s` }}>
                        <div className="product-card">
                            <div className="product-card-image-wrap">
                                <img
                                    src={item.image}
                                    className="product-card-image"
                                    alt={item.title}
                                />
                            </div>
                            <div className="d-flex flex-column flex-grow-1">
                                <div className="d-flex justify-content-between align-items-start mb-2">
                                    <span className="badge-premium">{item.category}</span>
                                    <div className="product-price">${item.price}</div>
                                </div>
                                <h5 className="text-truncate-2">
                                    {item.title}
                                </h5>
                                <div className="mt-auto pt-3 border-top d-flex justify-content-between align-items-center">
                                    <div className="d-flex text-warning small">
                                        {[...Array(5)].map((_, i) => (
                                            <i key={i} className={`bi bi-star${i < Math.floor(item.rating?.rate || 0) ? '-fill' : ''}`}></i>
                                        ))}
                                    </div>
                                    <Link to={`../product-item/${item.id}`} className="btn-premium py-2 px-3 fw-bold" style={{ fontSize: '0.85rem' }}>
                                        Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Bootstrap Icons */}
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" />
        </div>
    )
}

export default Products
