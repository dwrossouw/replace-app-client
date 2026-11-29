import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/auth.context";

function Navbar() {
  const { loggedUser, logoutUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/login", { replace: true });
  };

  return (
    <nav className="bg-forest text-cream p-4">
      <div className="flex flex-wrap items-center justify-between gap-4">

        <Link to="/" className="text-2xl font-bold">
          RePlace
        </Link>

        <div className="flex flex-wrap items-center gap-4">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>

          {loggedUser ? (
            <>
              <Link to="/explore">Explore</Link>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/listings/create">Give</Link>
              <Link to="/notifications">Notifications</Link>
              <Link to="/profile">Profile</Link>

              <span>Hi, {loggedUser.displayName}</span>

              <button
                onClick={handleLogout}
                className="bg-terracotta px-3 py-1 rounded"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Sign up</Link>
            </>
          )}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;