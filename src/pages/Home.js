import React from 'react';
import VideoList from '../components/VideoList';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { accessToken, googleSignIn, logout } = useAuth();

  if (!accessToken) {
    return (
      <div style={{ textAlign: 'center', marginTop: '80px' }}>
        <h2>Sign in to Google to upload videos</h2>
        <button onClick={googleSignIn} style={{ padding: '12px 24px', fontSize: '16px' }}>
          Sign in with Google
        </button>
      </div>
    );
  }

  return (
    <div>
      <button onClick={logout} style={{ float: 'right', margin: '16px' }}>Logout</button>
      <VideoList />
    </div>
  );
};

export default Home;
