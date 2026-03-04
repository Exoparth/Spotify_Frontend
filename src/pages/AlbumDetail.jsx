 
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { musicAPI } from '../api/apiClient';
import MusicPlayer from '../components/MusicPlayer';
import toast from 'react-hot-toast';

const AlbumDetail = () => {
  const { albumId } = useParams();
  const [album, setAlbum] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAlbumDetails();
  }, [albumId]);

  const fetchAlbumDetails = async () => {
    try {
      const response = await musicAPI.getAlbumById(albumId);
      setAlbum(response.data.album);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch album details');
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

  if (!album) {
    return <p className="text-center text-gray-400">Album not found</p>;
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">{album.title}</h2>
        <p className="text-gray-400 text-lg">
          By: {album.artist?.username || 'Unknown Artist'}
        </p>
      </div>

      <h3 className="text-2xl font-semibold mb-4">Tracks</h3>
      
      {album.musics?.length === 0 ? (
        <p className="text-gray-400">No tracks in this album</p>
      ) : (
        <div className="space-y-4">
          {album.musics?.map((music, index) => (
            <div key={music._id} className="flex items-center space-x-4">
              <span className="text-gray-400 w-8">{index + 1}</span>
              <MusicPlayer music={music} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AlbumDetail;