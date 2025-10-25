import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate(); // Use useNavigate instead of useHistory

  const handleSearch = () => {
    if (query) {
      navigate(`/search?q=${query}`); // Use navigate to redirect
    }
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search videos..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
};

export default SearchBar;
