import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-brand">
        <Link to="/" className="brand-link">
          <span className="brand-logo" aria-hidden="true">🎬</span>
          <span className="brand-name">CinéGLSI</span>
        </Link>
      </div>
      <Navbar />
    </header>
  );
}

export default Header;