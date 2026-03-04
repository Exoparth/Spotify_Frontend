 
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { musicAPI } from '../api/apiClient';
import toast from 'react-hot-toast';

const UploadMusic = () => {
  const [formData, setFormData] = useState({
    title: '',
    music: null,
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    if (e.target.name === 'music') {
      setFormData({
        ...formData,
        music: e.target.files[0],
      });
    } else {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.music) {
      toast.error('Please select a music file');
      return;
    }

    setLoading(true);

    const uploadData = new FormData();
    uploadData.append('title', formData.title);
    uploadData.append('music', formData.music);

    try {
      await musicAPI.uploadMusic(uploadData);
      toast.success('Music uploaded successfully');
      navigate('/musics');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to upload music');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-3xl font-bold mb-6">Upload Music</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-2">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500"
          />
        </div>

        <div>
          <label className="block mb-2">Music File</label>
          <input
            type="file"
            name="music"
            accept="audio/*"
            onChange={handleChange}
            required
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-green-600 file:text-white hover:file:bg-green-700"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed py-2 rounded-lg font-semibold transition"
        >
          {loading ? 'Uploading...' : 'Upload Music'}
        </button>
      </form>
    </div>
  );
};

export default UploadMusic;