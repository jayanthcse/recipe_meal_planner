import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FaUtensils, FaUser, FaSignOutAlt } from 'react-icons/fa';
import '../../styles/Navbar.css';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <FaUtensils /> Recipe Planner
        </Link>

        <div className="nav-menu">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/recipes" className="nav-link">Recipes</Link>
          
          {isAuthenticated && (
            <>
              <Link to="/meal-plans" className="nav-link">Meal Plans</Link>
              <Link to="/favorites" className="nav-link">Favorites</Link>
              <Link to="/profile" className="nav-link">
                <FaUser /> {user?.name}
              </Link>
              <button onClick={handleLogout} className="nav-link logout-btn">
                <FaSignOutAlt /> Logout
              </button>
            </>
          )}

          {!isAuthenticated && (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="btn-nav-primary">Get Started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
