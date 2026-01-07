// src/components/layout/Navbar.jsx
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { isAuthenticated, logout, user } = useAuth();
  const location = useLocation();

  const linkBase =
    "px-3 py-2 rounded-md text-sm font-medium transition-colors";
  const linkActive = "bg-indigo-600 text-white shadow-sm";
  const linkInactive =
    "text-slate-600 hover:text-slate-900 hover:bg-slate-100";

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-20">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">

        {/* Brand */}
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-sky-500 flex items-center justify-center text-white font-bold">
            TS
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-semibold text-slate-900">Ticket System</span>
            <span className="text-xs text-slate-500">Support made simple</span>
          </div>
        </Link>

        {/* Middle links */}
        <div className="hidden md:flex items-center gap-2">
          {isAuthenticated && user?.role !== "admin" && (
            <Link
              to="/tickets"
              className={`${linkBase} ${
                isActive("/tickets") ? linkActive : linkInactive
              }`}
            >
              My Tickets
            </Link>
          )}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <button
              onClick={logout}
              className="px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100 border border-slate-200 transition-colors"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className={`${linkBase} ${
                  isActive("/login") ? linkActive : linkInactive
                }`}
              >
                Login
              </Link>
              <Link
                to="/register"
                className={`${linkBase} ${
                  isActive("/register") ? linkActive : linkInactive
                }`}
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
