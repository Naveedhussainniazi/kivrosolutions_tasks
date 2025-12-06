import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ user, setUser }) => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    const delay = setTimeout(() => {
      navigate(search.trim() ? `/?search=${encodeURIComponent(search)}` : "/");
    }, 500);
    return () => clearTimeout(delay);
  }, [search, navigate, user]);

  useEffect(() => {
    setSearch("");
  }, [user]);
  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="bg-gray-900/50 backdrop-blur-lg border-b border-white/10 shadow-lg fixed w-full z-50">
      <div className="container mx-auto flex items-center justify-between px-6 py-3">
        <Link to="/" className="text-white text-xl font-semibold tracking-wide">
          Need Notes
        </Link>

        {user && (
          <div className="flex items-center space-x-4 w-full max-w-lg">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notes..."
              className="flex-1 px-4 py-2 rounded-xl bg-white/10 border border-white/20 
                     text-white placeholder-gray-300 focus:outline-none 
                     focus:border-blue-400 focus:ring-2 focus:ring-blue-500/40"
            />

            <span className="text-gray-300 font-medium">{user.username}</span>

            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl bg-red-600 text-white font-medium 
                     hover:bg-red-700 transition-all duration-300 shadow-lg"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
