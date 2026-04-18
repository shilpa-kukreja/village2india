"use client";
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function HomeVideo() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/videos/get');
      const sortedVideos = response.data.videos?.sort((a, b) => a.order - b.order) || [];
      setVideos(sortedVideos);
    } catch (error) {
      console.error('Error fetching videos:', error);
      setError('Failed to load videos');
    } finally {
      setLoading(false);
    }
  };

  // ✅ Loading UI
  if (loading) {
    return (
      <div className='py-12 bg-gray-50'>
        <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-[200px] bg-gray-300 rounded-lg animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  // ✅ Error UI
  if (error) {
    return (
      <div className='py-12 bg-gray-50'>
        <div className="container mx-auto px-4 text-center">
          <div className="text-red-600 bg-red-50 p-4 rounded-lg">
            {error}
          </div>
        </div>
      </div>
    );
  }

  if (videos.length === 0) return null;

  // ✅ Only 4 videos
  const displayVideos = videos.slice(0, 4);

  return (
    <div className='py-12 bg-gray-50'>
      <div className="container mx-auto px-4">

        {/* 🔥 2x2 GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {displayVideos.map((video) => (
            <video
              key={video._id}
              src={`http://localhost:5000${video.video}`}
              loop
              autoPlay
              muted
              playsInline
              className="w-full h-[180px] sm:h-[220px] lg:h-[260px] object-cover rounded-lg shadow-lg"
            />
          ))}
        </div>

      </div>
    </div>
  );
}

export default HomeVideo;