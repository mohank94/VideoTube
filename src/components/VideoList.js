import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import VideoUpload from './VideoUpload';

const VideoList = () => {
  const [showUpload, setShowUpload] = useState(false);
  const { accessToken } = useAuth();

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <button 
          onClick={() => setShowUpload(!showUpload)}
          style={{ padding: '10px 20px', fontSize: '16px' }}
        >
          {showUpload ? 'Cancel Upload' : 'Upload Video'}
        </button>
      </div>
      {showUpload && <VideoUpload />}
      {/* You can add code to list videos from Drive if needed */}
    </div>
  );
};

export default VideoList;