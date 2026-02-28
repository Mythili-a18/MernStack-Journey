import { products } from "../data/products";
import ProductCard from "../components/ui/productCard";

function Products() {
  return (
    <div className="container" style={{ marginTop: "80px" }}>
      <h2 style={{ marginBottom: "40px" }}>Our Collections</h2>
      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default Products;