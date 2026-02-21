import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  if (!user) {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="navbar-logo">Community Help Exchange</div>
      <div className="navbar-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/profile">Profile</Link>
        <span className="navbar-credits">Credits: {user.credits}</span>
        <button type="button" onClick={logout} className="secondary-button">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
