const DRIVE_API_ENDPOINT = 'https://www.googleapis.com/drive/v3';

export const listVideos = async (accessToken) => {
  if (!accessToken) {
    throw new Error('No access token available');
  }

  try {
    console.log('Fetching videos with access token:', accessToken.substring(0, 10) + '...');
    const response = await fetch(`${DRIVE_API_ENDPOINT}/files?q=mimeType contains 'video/'&fields=files(id,name,webViewLink,thumbnailLink,createdTime,videoMediaMetadata)&orderBy=createdTime desc&pageSize=50`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Drive API Error:', errorData);
      
      if (response.status === 401) {
        throw new Error('Authentication token expired or invalid');
      }
      throw new Error(`Drive API error: ${response.status} ${errorData.error?.message || ''}`);
    }

    const data = await response.json();
    return data.files || [];
  } catch (error) {
    console.error('Error fetching videos from Google Drive:', error);
    throw error;
  }
};

export const getVideoThumbnail = async (accessToken, fileId) => {
  try {
    const response = await fetch(`${DRIVE_API_ENDPOINT}/files/${fileId}?fields=thumbnailLink`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.thumbnailLink;
  } catch (error) {
    console.error('Error fetching video thumbnail:', error);
    return null;
  }
};

export const uploadVideo = async (accessToken, file, onProgress) => {
  try {
    // Get upload URL
    const response = await fetch(`${DRIVE_API_ENDPOINT}/files?uploadType=resumable`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: file.name,
        mimeType: file.type
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const uploadUrl = response.headers.get('location');

    // Upload the file
    const uploadResponse = await fetch(uploadUrl, {
      method: 'PUT',
      headers: {
        'Content-Type': file.type,
        'Content-Length': file.size
      },
      body: file
    });

    if (!uploadResponse.ok) {
      throw new Error(`Upload failed with status: ${uploadResponse.status}`);
    }

    const fileData = await uploadResponse.json();
    return fileData;
  } catch (error) {
    console.error('Error uploading video to Google Drive:', error);
    throw error;
  }
};