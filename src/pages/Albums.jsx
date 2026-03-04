import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { musicAPI } from '../api/apiClient';
import toast from 'react-hot-toast';

const Albums = () => {

  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchAlbums();
  }, []);

  const fetchAlbums = async () => {
    try {

      let response;

      if (user?.role === "artist") {
        response = await musicAPI.getMyAlbums();
      } else {
        response = await musicAPI.getAllAlbums();
      }

      setAlbums(response.data.albums);

    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch albums');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">
        {user?.role === "artist" ? "My Albums" : "Albums"}
      </h2>

      {albums.length === 0 ? (
        <p className="text-gray-400 text-center">No albums available</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {albums.map((album) => (
            <Link
              key={album._id}
              to={`/album/${album._id}`}
              className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition"
            >
              <h3 className="text-xl font-semibold mb-2">{album.title}</h3>

              <p className="text-gray-400">
                By: {album.artist?.username || "Unknown Artist"}
              </p>
            </Link>
          ))}

        </div>
      )}
    </div>
  );
};

export default Albums;