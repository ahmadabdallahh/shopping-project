import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom"

const ProductItem = () => {
    const { id } = useParams()
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    const getProduct = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`https://fakestoreapi.com/products/${id}`)
            setProduct(response.data)
        } catch (error) {
            console.error("Error fetching product:", error)
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getProduct()
    }, [id]);

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        )
    }

    if (!product) return <div className="text-center py-5">Product not found</div>;

    return (
        <div className="py-5">
            <nav aria-label="breadcrumb" className="mb-5 fade-in-up">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link to="/" className="text-muted text-decoration-none">Home</Link></li>
                    <li className="breadcrumb-item"><Link to="/products" className="text-muted text-decoration-none">Products</Link></li>
                    <li className="breadcrumb-item active fw-bold" aria-current="page">{product.title}</li>
                </ol>
            </nav>

            <div className="detail-card fade-in-up">
                <div className="row g-5 align-items-center text-start">
                    <div className="col-md-6">
                        <div className="product-detail-image-wrap">
                            <img
                                src={product.image}
                                className="product-detail-image img-fluid"
                                alt={product.title}
                            />
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="ps-md-4">
                            <span className="badge-premium mb-3 d-inline-block">
                                {product.category}
                            </span>
                            <h1 className="display-5 fw-bold mb-3">{product.title}</h1>

                            <div className="d-flex align-items-center gap-2 mb-4">
                                <div className="d-flex text-warning">
                                    {[...Array(5)].map((_, i) => (
                                        <i key={i} className={`bi bi-star${i < Math.floor(product.rating?.rate || 0) ? '-fill' : ''}`}></i>
                                    ))}
                                </div>
                                <span className="text-muted fw-bold">({product.rating?.count || 0} customer reviews)</span>
                            </div>

                            <div className="mb-4">
                                <span className="display-4 fw-bold text-brand">${product.price}</span>
                            </div>

                            <p className="lead text-muted mb-5" style={{ lineHeight: '1.8' }}>
                                {product.description}
                            </p>

                            <div className="d-flex flex-wrap gap-3">
                                <button className="btn-premium flex-grow-1 py-3 px-5 shadow-lg">
                                    <i className="bi bi-cart-plus me-2"></i>
                                    Add to Cart
                                </button>
                                <button className="btn btn-outline-dark rounded-4 px-4">
                                    <i className="bi bi-heart"></i>
                                </button>
                            </div>

                            <div className="mt-5 pt-4 border-top">
                                <div className="row g-4 pt-2">
                                    <div className="col-sm-6">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="contact-icon-box" style={{ width: '40px', height: '40px', background: 'var(--border)' }}>🚚</div>
                                            <div className="small fw-bold">Free Express Delivery</div>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="contact-icon-box" style={{ width: '40px', height: '40px', background: 'var(--border)' }}>🛡️</div>
                                            <div className="small fw-bold">2 Year Warranty</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bootstrap Icons */}
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" />
        </div>
    )
}

export default ProductItem
