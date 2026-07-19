import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', backgroundColor: '#1a1a1a', borderBottom: '1px solid #2d2d2d' }}>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h2 style={{ margin: 0, color: '#e50914', letterSpacing: '1px' }}>CineTrack</h2>
      </Link>
      <div>
        <Link to="/" style={{ color: '#fff', marginRight: '1.5rem', textDecoration: 'none', fontWeight: '500' }}>Home</Link>
        <Link to="/favorites" style={{ color: '#fff', textDecoration: 'none', fontWeight: '500' }}>Favorites ❤️</Link>
      </div>
    </nav>
  );
}