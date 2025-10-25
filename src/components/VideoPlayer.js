import React from 'react';
import ReactPlayer from 'react-player';


const YOUTUBE_URL = 'https://www.youtube.com/watch?v=xPfzx5F-8aw&list=RDxPfzx5F-8aw&start_radio=1';

const VideoPlayer = ({ url }) => {
  const videoUrl = url || YOUTUBE_URL;
  return (
    <div className="video-player">
      <ReactPlayer
        url={videoUrl}
        playing={true}
        controls={true}
        width="100%"
        height="100%"
      />
    </div>
  );
};

export default VideoPlayer;
