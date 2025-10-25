// src/components/VideoCard.js
import React from 'react';
import { Link } from 'react-router-dom';

const VideoCard = ({ video }) => (
  <div className="video-card">
    <Link to={`/video/${video.id}`}>
      <img src={video.thumbnail} alt={video.title} />
      <h3>{video.title}</h3>
      <p>{video.channel}</p>
    </Link>
  </div>
);

export default VideoCard;
