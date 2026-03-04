 
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const { user, isAuthenticated, isArtist, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-gray-800 border-b border-gray-700">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold text-green-500">
            Spotify Clone
          </Link>

          <div className="flex items-center space-x-4">
            <Link to="/musics" className="hover:text-green-500 transition">
              Musics
            </Link>
            <Link to="/albums" className="hover:text-green-500 transition">
              Albums
            </Link>
            
            {isAuthenticated ? (
              <>
                {isArtist && (
                  <>
                    <Link to="/upload" className="hover:text-green-500 transition">
                      Upload Music
                    </Link>
                    <Link to="/create-album" className="hover:text-green-500 transition">
                      Create Album
                    </Link>
                  </>
                )}
                <div className="flex items-center space-x-2">
                  <span className="text-gray-300">Welcome, {user?.username}</span>
                  <button
                    onClick={handleLogout}
                    className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="space-x-2">
                <Link
                  to="/login"
                  className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;