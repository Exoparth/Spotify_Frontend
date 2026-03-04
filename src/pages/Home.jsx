 
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="text-center">
      <h1 className="text-5xl font-bold mb-6">Welcome to Spotify Clone</h1>
      <p className="text-xl text-gray-400 mb-8">
        Stream your favorite music, create albums, and discover new artists
      </p>
      
      <div className="flex justify-center space-x-4">
        {!isAuthenticated ? (
          <>
            <Link
              to="/register"
              className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-lg text-lg font-semibold transition"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="bg-gray-700 hover:bg-gray-600 px-8 py-3 rounded-lg text-lg font-semibold transition"
            >
              Login
            </Link>
          </>
        ) : (
          <Link
            to="/musics"
            className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-lg text-lg font-semibold transition"
          >
            Start Listening
          </Link>
        )}
      </div>
    </div>
  );
};

export default Home;