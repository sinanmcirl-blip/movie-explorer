import React from 'react';
import { Link } from 'react-router-dom';
import { useMovies } from '../context/MovieContext';

export default function Favorites() {
  const { favorites, removeFromFavorites } = useMovies();

  return (
    <div style={{ padding: '2rem' }}>
      <h2 style={{ marginBottom: '1.5rem', color: '#fff' }}>My Favorite Movies</h2>

      {favorites.length === 0 ? (
        <div style={{ padding: '3rem', textAlign: 'center', background: '#1f1f1f', borderRadius: '8px' }}>
          <p style={{ color: '#aaa', margin: '0 0 1rem 0' }}>No favorite movies added yet!</p>
          <Link to="/" style={{ color: '#e50914', textDecoration: 'none', fontWeight: 'bold' }}>Explore Trending Movies →</Link>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '2rem'
        }}>
          {favorites.map(movie => (
            <div key={movie.id} style={{ backgroundColor: '#1f1f1f', borderRadius: '8px', overflow: 'hidden', border: '1px solid #333', position: 'relative' }}>
              <Link to={`/movie/${movie.id}`} style={{ textDecoration: 'none' }}>
                <img 
                  src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Poster'} 
                  alt={movie.title} 
                  style={{ width: '100%', display: 'block' }}
                />
              </Link>
              <div style={{ padding: '1rem', color: 'white' }}>
                <h4 style={{ margin: '0 0 0.5rem 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{movie.title}</h4>
                <button 
                  onClick={() => removeFromFavorites(movie.id)}
                  style={{
                    width: '100%', padding: '0.4rem', backgroundColor: '#333', color: '#ff4d4d',
                    border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold'
                  }}
                >
                  Remove ❤️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}