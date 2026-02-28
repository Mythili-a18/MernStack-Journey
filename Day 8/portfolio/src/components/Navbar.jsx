import "../styles/Navbar.css"; // go up one folder, then into styles

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Mythili A</h2>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;

