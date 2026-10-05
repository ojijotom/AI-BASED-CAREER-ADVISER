import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="topbar">
      <Link to="/" className="brand">
        <span className="brand-mark">CI</span>
        <span>Career Intelligence</span>
      </Link>
      <nav className="topnav">
        <Link to="/careers">Careers</Link>
        <Link to="/jobs">Jobs</Link>
        <Link to="/login" className="nav-button">Sign in</Link>
      </nav>
    </header>
  );
}