import { Link } from "react-router-dom";
import Button from "../components/ui/Button";

function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <h1>Elegance Woven with Tradition</h1>
          <Link to="/products">
            <Button>Shop Now</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;