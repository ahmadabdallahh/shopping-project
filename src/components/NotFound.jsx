import { Link } from 'react-router-dom'

const NotFound = () => {
    return (
        <div className="not-found-container">
            <div className="not-found-content fade-in-up">
                <div className="not-found-code">404</div>
                <h1 className="not-found-title">Page Not Found</h1>
                <p className="not-found-message">
                    Oops! The page you're looking for doesn't exist. It might have been moved, deleted, or you entered the wrong URL.
                </p>
                <div className="not-found-actions">
                    <Link to="/" className="btn-premium">
                        <i className="bi bi-house me-2"></i>
                        Go Home
                    </Link>
                    <Link to="/products" className="btn btn-outline-dark rounded-4 px-4 py-3">
                        <i className="bi bi-grid me-2"></i>
                        Browse Products
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default NotFound
