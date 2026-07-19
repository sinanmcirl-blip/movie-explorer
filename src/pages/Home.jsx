import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTrendingMovies, searchMovies } from '../services/api';
import { useMovies } from '../context/MovieContext';

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('popular'); // Tracks 'popular', 'top_rated', 'upcoming'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // If user is actively typing a search query, prioritize the search behavior
    if (searchQuery.trim()) {
      const delayDebounceFn = setTimeout(async () => {
        setLoading(true);
        const searchResults = await searchMovies(searchQuery);
        setMovies(searchResults);
        setLoading(false);
      }, 500);

      return () => clearTimeout(delayDebounceFn);
    }

    // Otherwise, fetch data based on the selected category tab
    const loadCategoryData = async () => {
      setLoading(true);
      const categoryData = await getTrendingMovies(activeCategory);
      setMovies(categoryData);
      setLoading(false);
    };
    loadCategoryData();
  }, [searchQuery, activeCategory]);

  return (
    <div style={{ padding: '2rem' }}>
      {/* Search Bar Input */}
      <div style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
        <input
          type="text"
          placeholder="Search for a movie..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            width: '100%',
            maxWidth: '500px',
            padding: '0.8rem 1.2rem',
            borderRadius: '25px',
            border: '1px solid #333',
            backgroundColor: '#1f1f1f',
            color: 'white',
            fontSize: '1rem',
            outline: 'none'
          }}
        />
      </div>

      {/* Category Filter Toggles - Hidden when user is searching */}
      {!searchQuery.trim() && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
          {[
            { id: 'popular', label: '🔥 Popular' },
            { id: 'top_rated', label: '⭐ Top Rated' },
            { id: 'upcoming', label: '📅 Upcoming' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              style={{
                padding: '0.6rem 1.2rem',
                borderRadius: '20px',
                border: 'none',
                backgroundColor: activeCategory === tab.id ? '#e50914' : '#2c2c2c',
                color: 'white',
                cursor: 'pointer',
                fontWeight: 'bold',
                transition: 'background-color 0.2s'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      <h2 style={{ marginBottom: '1.5rem', color: '#fff' }}>
        {searchQuery ? `Results for "${searchQuery}"` : `${activeCategory.replace('_', ' ').toUpperCase()} MOVIES`}
      </h2>
      
      {loading ? (
        <div style={{ color: 'white', padding: '2rem', textAlign: 'center' }}>Loading content...</div>
      ) : movies.length === 0 ? (
        <div style={{ color: '#aaa', padding: '2rem', textAlign: 'center' }}>No results found.</div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '2rem'
        }}>
          {movies.map(movie => (
            <Link key={movie.id} to={`/movie/${movie.id}`} style={{ textDecoration: 'none' }}>
              <div style={{
                backgroundColor: '#1f1f1f',
                borderRadius: '8px',
                overflow: 'hidden',
                border: '1px solid #333',
                height: '100%'
              }}>
                <img 
                  src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Poster+Found'} 
                  alt={movie.title} 
                  style={{ width: '100%', display: 'block', minHeight: '300px', background: '#2c2c2c' }}
                />
                <div style={{ padding: '1rem', color: 'white' }}>
                  <h4 style={{ margin: '0 0 0.5rem 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{movie.title}</h4>
                  <p style={{ margin: 0, color: '#aaa', fontSize: '0.9rem' }}>⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}</p>
                  
                  {(() => {
                    const { isFavorite, addToFavorites, removeFromFavorites } = useMovies();
                    const favorite = isFavorite(movie.id);

                    return (
                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          favorite ? removeFromFavorites(movie.id) : addToFavorites(movie);
                        }}
                        style={{
                          marginTop: '0.8rem', width: '100%', padding: '0.4rem', 
                          backgroundColor: favorite ? '#e50914' : '#333', 
                          color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer',
                          fontWeight: '500'
                        }}
                      >
                        {favorite ? 'Unfavorite ❤️' : 'Favorite ♡'}
                      </button>
                    );
                  })()}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}