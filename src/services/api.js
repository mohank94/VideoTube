export const fetchCategories = () => {
  return Promise.resolve(categories);
};
// src/services/api.js
const videos = [
  {
    id: 1,
    title: 'Trending Video',
    channel: 'Trending Channel',
    thumbnail: 'https://img.youtube.com/vi/xPfzx5F-8aw/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=xPfzx5F-8aw&list=RDxPfzx5F-8aw&start_radio=1',
    description: 'This is the trending video you requested.',
    category: 'Trending',
  },
];

const categories = [
  { id: 1, name: 'Trending' },
  { id: 2, name: 'Music' },
  { id: 3, name: 'Technology' },
  { id: 4, name: 'Education' },
  { id: 5, name: 'Sports' },
  // Add more categories as needed
];

export const fetchVideos = () => {
  return Promise.resolve(videos);
};

export const fetchVideo = (id) => {
  return Promise.resolve(videos.find((video) => video.id === parseInt(id)));
};
