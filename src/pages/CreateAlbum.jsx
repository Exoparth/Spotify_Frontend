import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { musicAPI } from '../api/apiClient';
import toast from 'react-hot-toast';

const CreateAlbum = () => {
  const [title, setTitle] = useState('');
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title) {
      toast.error("Album title is required");
      return;
    }

    if (files.length === 0) {
      toast.error("Please upload at least one music file");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);

    files.forEach((file) => {
      formData.append("musics", file);
    });

    try {
      setLoading(true);

      await musicAPI.createAlbum(formData);

      toast.success("Album created successfully");
      navigate("/albums");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create album");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Create Album</h2>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Album Title */}
        <div>
          <label className="block mb-2">Album Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500"
          />
        </div>

        {/* Music Upload */}
        <div>
          <label className="block mb-4">Upload Musics</label>

          <input
            type="file"
            multiple
            accept="audio/*"
            onChange={(e) => setFiles([...e.target.files])}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2"
          />

          {files.length > 0 && (
            <div className="mt-4 text-sm text-gray-400">
              {files.length} music file(s) selected
            </div>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed py-2 rounded-lg font-semibold transition"
        >
          {loading ? "Creating..." : "Create Album"}
        </button>

      </form>
    </div>
  );
};

export default CreateAlbum;