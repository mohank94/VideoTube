// src/pages/Signin.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Signin = () => {
  const { googleSignIn } = useAuth();
  const navigate = useNavigate();

  const handleGoogleSignin = async () => {
    try {
      await googleSignIn();
      navigate('/'); // Redirect to home after successful sign-in
    } catch (error) {
      console.error('Error signing in with Google:', error);
      alert('Sign-in failed. Please try again.');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      padding: '2rem 0',
    }}>
      <div style={{
        background: '#fff',
        padding: '3rem 2.5rem',
        borderRadius: '20px',
        boxShadow: '0 6px 32px rgba(0,0,0,0.10)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        minWidth: 340,
        maxWidth: 380,
        margin: '2rem 1rem',
      }}>
        <img src="/logo192.png" alt="VideoTube Logo" style={{ width: 72, marginBottom: 28 }} />
        <h2 style={{ marginBottom: 16, color: '#222', fontSize: 28, letterSpacing: 0.5 }}>Welcome to <span style={{ color: '#1976d2' }}>VideoTube</span></h2>
        <p style={{ color: '#666', marginBottom: 40, fontSize: 17, textAlign: 'center', lineHeight: 1.5 }}>Sign in to access your personalized video experience</p>
        <button
          onClick={handleGoogleSignin}
          style={{
            background: '#fff',
            color: '#444',
            border: '1px solid #ccc',
            borderRadius: '24px',
            padding: '0.9rem 2.7rem',
            fontSize: '1.15rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            fontWeight: 500,
            boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
            transition: 'box-shadow 0.2s',
            marginTop: 8,
          }}
        >
          <img src="https://developers.google.com/identity/images/g-logo.png" alt="Google logo" style={{ width: 30, height: 30, marginRight: 18 }} />
          Sign in with Google
        </button>
      </div>
    </div>
  );
};

export default Signin;
