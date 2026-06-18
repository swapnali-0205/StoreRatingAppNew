import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="navbar-custom">

      <div className="logo">
        🏪 Store Rating
      </div>

      <Link className="nav-link-custom" to="/dashboard">
  📊 Dashboard
</Link>

<Link className="nav-link-custom" to="/stores">
  🏪 Stores
</Link>

      <button
        className="logout-btn"
        onClick={logout}
      >
        Logout
      </button>

    </div>
  );
}

export default Navbar;