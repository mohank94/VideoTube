// src/components/Header.js
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SearchBar from './SearchBar';
import { fetchCategories } from '../services/api';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { useAuth } from '../context/AuthContext';
import './Header.css';


const Header = () => {
  const [categories, setCategories] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    fetchCategories().then(setCategories);
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <header
      className="header"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem 0 1rem 0',
        background: '#111',
        boxShadow: '0 2px 8px rgba(0,0,0,0.10)',
      }}
    >
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h1 style={{ margin: 0, color: '#fff', letterSpacing: 1 }}>VideoTube</h1>
      </Link>
      <div style={{ margin: '1rem 0', width: '100%', display: 'flex', justifyContent: 'center', position: 'relative' }}>
        <SearchBar />
        <div className="user-section">
          {user ? (
            <div className="user-info">
              <img src={user.photoURL} alt="Profile" className="profile-pic" />
              <span className="user-name">{user.displayName}</span>
              <button onClick={handleSignOut} className="sign-out-btn">
                Sign Out
              </button>
            </div>
          ) : (
            <Link to="/signin">
              <button style={{ padding: '0.5rem 1.5rem', fontSize: '1rem', borderRadius: '20px', border: 'none', background: '#fff', color: '#111', fontWeight: 600, cursor: 'pointer', boxShadow: '0 1px 4px rgba(0,0,0,0.07)' }}>
                Sign In
              </button>
            </Link>
          )}
        </div>
      </div>
      <nav style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
        {categories.map((cat) => (
          <span key={cat.id} style={{ margin: '0 1rem', fontWeight: 500, color: '#fff' }}>{cat.name}</span>
        ))}
      </nav>
    </header>
  );
};

export default Header;
