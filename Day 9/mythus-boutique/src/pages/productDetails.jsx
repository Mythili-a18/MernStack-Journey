import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import Button from "../components/ui/Button";

function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => String(p.id) === String(id));

  if (!product) {
    return (
      <div className="container" style={{ marginTop: 80 }}>
        <h2>Product not found</h2>
        <Link to="/products">Back to Collections</Link>
      </div>
    );
  }

  const discounted = Math.round(
    product.price - (product.price * (product.offer || 0)) / 100
  );

  return (
    <div className="container" style={{ marginTop: 80 }}>
      <div className="product-detail">
        <div className="image-column">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="info-column">
          <h2>{product.name}</h2>
          <p>{product.desc}</p>
          <p style={{ fontSize: 22, fontWeight: 700 }}>
            ₹{discounted} <span className="old-price">₹{product.price}</span>
          </p>
          <div style={{ marginTop: 20 }}>
            <Button>Add to Cart</Button>
            <Link to="/products" style={{ marginLeft: 16 }}>
              Back
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
