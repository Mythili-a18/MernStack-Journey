import { Link, NavLink } from "react-router-dom";
import { FaShoppingBag, FaBars, FaTimes } from "react-icons/fa";
import { useState, useEffect } from "react";
import "./Navbar.css";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      setScrolled(window.scrollY > 50);
    });
  }, []);

  const [open, setOpen] = useState(false);

  return (
    <nav className={scrolled ? "navbar scrolled" : "navbar"}>
      <div className="container nav-content">
        <Link to="/" className="logo">
          Mythus Boutique
        </Link>

        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="menu">
          {open ? <FaTimes /> : <FaBars />}
        </button>

        <div className={`nav-links ${open ? "open" : ""}`} onClick={() => setOpen(false)}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Collections</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/cart" className="cart-icon">
            <FaShoppingBag />
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;