import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './VideoUpload.css';

const VideoUpload = ({ onUploadSuccess }) => {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [uploadProgress, setUploadProgress] = useState({});
  const { accessToken } = useAuth();

  const handleFileSelect = (event) => {
    const selectedFiles = Array.from(event.target.files);
    const videoFiles = selectedFiles.filter(file => file.type.startsWith('video/'));
    if (videoFiles.length !== selectedFiles.length) {
      setError('Please select only video files');
      return;
    }
    setFiles(videoFiles);
    setError(null);
  };

  const uploadFile = async (file) => {
    try {
      // Step 1: Get upload URL from Google Drive
      const metadata = {
        name: file.name,
        mimeType: file.type
      };
      const res = await fetch(
        'https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable',
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(metadata)
        }
      );
      if (!res.ok) throw new Error('Failed to get upload URL');
      const uploadUrl = res.headers.get('location');

      // Step 2: Upload file
      const uploadRes = await fetch(uploadUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': file.type,
          'Content-Length': file.size
        },
        body: file
      });
      if (!uploadRes.ok) throw new Error('Upload failed');
      const fileData = await uploadRes.json();
      return fileData;
    } catch (error) {
      console.error('Upload error:', error);
      throw error;
    }
  };

  const handleUpload = async () => {
    if (files.length === 0) return;
    setUploading(true);
    setError(null);
    try {
      const uploadPromises = files.map(file => uploadFile(file));
      const results = await Promise.all(uploadPromises);
      if (onUploadSuccess) {
        onUploadSuccess(results);
      }
      setFiles([]);
      setUploadProgress({});
      alert('Video(s) uploaded successfully!');
    } catch (err) {
      setError('Failed to upload one or more files. Please try again.');
      console.error('Upload error:', err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="upload-container">
      <div className="upload-area">
        <input
          type="file"
          accept="video/*"
          onChange={handleFileSelect}
          disabled={uploading}
          multiple
          className="file-input"
          id="video-upload"
        />
        <label htmlFor="video-upload" className="upload-label">
          <div className="upload-icon">📁</div>
          <div className="upload-text">
            {uploading ? 'Uploading...' : 'Click or drag videos here'}
          </div>
          <div className="upload-hint">
            Support for multiple video files
          </div>
        </label>
      </div>

      {files.length > 0 && (
        <div className="selected-files">
          <h3>Selected Videos ({files.length})</h3>
          {files.map((file, index) => (
            <div key={index} className="file-item">
              <div className="file-info">
                <span className="file-name">{file.name}</span>
                <span className="file-size">
                  {(file.size / (1024 * 1024)).toFixed(2)} MB
                </span>
              </div>
              {uploadProgress[file.name] !== undefined && (
                <div className="progress-container">
                  <div 
                    className="progress-bar"
                    style={{ width: `${uploadProgress[file.name]}%` }}
                  />
                  <span className="progress-text">
                    {Math.round(uploadProgress[file.name])}%
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ...existing code... */}

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <button
        onClick={handleUpload}
        disabled={files.length === 0 || uploading}
        className="upload-button"
      >
        {uploading ? 'Uploading...' : 'Upload Videos'}
      </button>
    </div>
  );
};

export default VideoUpload;
