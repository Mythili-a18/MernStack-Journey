import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const discounted = Math.round(
    product.price - (product.price * (product.offer || 0)) / 100
  );

  return (
    <div className="product-card">
      <div className="image-wrapper">
        {product.offer > 0 && (
          <span className="offer-badge">
            {product.offer}% OFF
          </span>
        )}
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-info">
        <h4>{product.name}</h4>
        <p>
          ₹{discounted}
          <span className="old-price">₹{product.price}</span>
        </p>
        <Link to={`/product/${product.id}`} className="view-btn">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;