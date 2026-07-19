import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieDetails } from '../services/api';

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDetails = async () => {
      setLoading(true);
      const data = await getMovieDetails(id);
      setMovie(data);
      setLoading(false);
    };
    loadDetails();
  }, [id]);

  if (loading) return <div style={{ color: 'white', padding: '3rem', textAlign: 'center' }}>Loading details...</div>;
  if (!movie) return <div style={{ color: 'white', padding: '3rem', textAlign: 'center' }}>Movie details not found.</div>;

  const backdropUrl = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;
  const posterUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  return (
    <div style={{ color: 'white', minHeight: '90vh', backgroundColor: '#141414' }}>
      {/* Hero Backdrop Banner */}
      <div style={{
        height: '40vh',
        backgroundImage: `linear-gradient(to bottom, rgba(20,20,20,0.1), #141414), url(${backdropUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }} />

      {/* Content Section Layout */}
      <div style={{ padding: '0 2rem 2rem 2rem', marginTop: '-10vh', display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
        <img 
          src={movie.poster_path ? posterUrl : 'https://via.placeholder.com/300x450?text=No+Poster'} 
          alt={movie.title} 
          style={{ width: '280px', borderRadius: '12px', boxShadow: '0 8px 24px rgba(0,0,0,0.5)', zIndex: 2 }}
        />
        
        <div style={{ flex: '1', minWidth: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'end' }}>
          <button onClick={() => navigate(-1)} style={{
            alignSelf: 'flex-start', padding: '0.5rem 1rem', marginBottom: '1rem', backgroundColor: '#333', 
            color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer'
          }}>
            ← Back
          </button>
          
          <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '2.5rem' }}>{movie.title}</h1>
          <p style={{ color: '#aaa', fontStyle: 'italic', margin: '0 0 1rem 0' }}>{movie.tagline}</p>
          
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            <span>📅 {movie.release_date}</span>
            <span>⏱️ {movie.runtime} min</span>
            <span>⭐ {movie.vote_average?.toFixed(1)}/10</span>
          </div>

          <h3>Overview</h3>
          <p style={{ lineHeight: '1.6', color: '#ddd', maxWidth: '800px' }}>{movie.overview}</p>

          <h4 style={{ marginBottom: '0.5rem' }}>Genres</h4>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {movie.genres?.map(g => (
              <span key={g.id} style={{ backgroundColor: '#e50914', padding: '0.3rem 0.8rem', borderRadius: '15px', fontSize: '0.85rem' }}>
                {g.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}