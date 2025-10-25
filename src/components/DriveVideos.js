import React, { useState, useEffect } from 'react';
import { initGoogleDriveClient, listVideos } from '../services/googleDrive';
import './DriveVideos.css';

const DriveVideos = ({ accessToken }) => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVideos = async () => {
      if (!accessToken) {
        setError('No access token available');
        setLoading(false);
        return;
      }

      try {
        const driveClient = initGoogleDriveClient(accessToken);
        const videosList = await listVideos(driveClient);
        setVideos(videosList);
        setError(null);
      } catch (err) {
        setError('Failed to fetch videos from Google Drive');
        console.error('Error fetching videos:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, [accessToken]);

  if (loading) {
    return (
      <div className="drive-videos-loading">
        <div className="loader"></div>
        <p>Loading your videos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="drive-videos-error">
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className="drive-videos-empty">
        <p>No videos found in your Google Drive</p>
      </div>
    );
  }

  return (
    <div className="drive-videos-container">
      <h2>Your Google Drive Videos</h2>
      <div className="drive-videos-grid">
        {videos.map((video) => (
          <div key={video.id} className="video-card">
            <div className="video-thumbnail">
              {video.thumbnailLink ? (
                <img
                  src={video.thumbnailLink}
                  alt={video.name}
                  onError={(e) => {
                    e.target.src = '/placeholder-video.png';
                  }}
                />
              ) : (
                <div className="placeholder-thumbnail">
                  <span className="video-icon">▶</span>
                </div>
              )}
            </div>
            <div className="video-info">
              <h3>{video.name}</h3>
              <p className="video-date">
                {new Date(video.createdTime).toLocaleDateString()}
              </p>
              <a
                href={video.webViewLink}
                target="_blank"
                rel="noopener noreferrer"
                className="view-button"
              >
                Open in Drive
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DriveVideos;