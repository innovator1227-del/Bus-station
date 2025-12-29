import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-left">
        <img src={logo} alt="Logo" className="nav-logo" />
        <h2>Bahirdar Bus Station</h2>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/search">Search</Link>
        <Link to="/ticket">Ticket</Link>
        <Link to="/categories">Categories</Link>
        <Link to="/offers">Offers</Link>
      </div>
    </nav>
  );
}
