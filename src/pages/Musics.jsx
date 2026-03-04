import React, { useState, useEffect } from 'react';
import { musicAPI } from '../api/apiClient';
import MusicPlayer from '../components/MusicPlayer';
import toast from 'react-hot-toast';

const Musics = () => {
  const [musics, setMusics] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchMusics();
  }, []);

  const fetchMusics = async () => {
    try {

      let response;

      if (user?.role === "artist") {
        response = await musicAPI.getMyMusics();
      } else {
        response = await musicAPI.getAllMusics();
      }

      setMusics(response.data.musics);

    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch musics');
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
        {user?.role === "artist" ? "My Musics" : "All Musics"}
      </h2>

      {musics.length === 0 ? (
        <p className="text-gray-400 text-center">No musics available</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {musics.map((music) => (
            <MusicPlayer key={music._id} music={music} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Musics;