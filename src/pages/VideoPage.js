// src/pages/VideoPage.js
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import VideoPlayer from '../components/VideoPlayer';
import { fetchVideo } from '../services/api';

const VideoPage = () => {
  const { id } = useParams();
  const [video, setVideo] = useState(null);

  useEffect(() => {
    fetchVideo(id).then((data) => setVideo(data));
  }, [id]);

  if (!video) return <div>Loading...</div>;

  return (
    <div className="video-page">
      <VideoPlayer url={video.url} />
      <h3>{video.title}</h3>
      <p>{video.description}</p>
    </div>
  );
};

export default VideoPage;
