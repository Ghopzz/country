import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <h2>🌍  Countries Explorer</h2>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/countries">Countries</Link>
        <Link to="/about">About</Link>
      </nav>
    </header>
  );
}

export default Header;