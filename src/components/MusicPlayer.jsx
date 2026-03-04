 
import React, { useState, useRef } from 'react';

const MusicPlayer = ({ music }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <audio ref={audioRef} src={music.uri} />
      <div className="flex items-center space-x-4">
        <button
          onClick={togglePlay}
          className="bg-green-600 hover:bg-green-700 rounded-full p-3 transition"
        >
          {isPlaying ? (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
          )}
        </button>
        <div>
          <h3 className="font-semibold">{music.title}</h3>
          <p className="text-sm text-gray-400">{music.artist?.username}</p>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;