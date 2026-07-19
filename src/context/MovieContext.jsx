import React, { createContext, useState, useEffect, useContext } from 'react';

const MovieContext = createContext();

export function MovieProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    // Initialize state directly from localStorage on load
    const localData = localStorage.getItem("movie_favorites");
    return localData ? JSON.parse(localData) : [];
  });

  // Sync with localStorage whenever the favorites array changes
  useEffect(() => {
    localStorage.setItem("movie_favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (movie) => {
    if (!favorites.some(fav => fav.id === movie.id)) {
      setFavorites([...favorites, movie]);
    }
  };

  const removeFromFavorites = (movieId) => {
    setFavorites(favorites.filter(fav => fav.id !== movieId));
  };

  const isFavorite = (movieId) => {
    return favorites.some(fav => fav.id === movieId);
  };

  return (
    <MovieContext.Provider value={{ favorites, addToFavorites, removeFromFavorites, isFavorite }}>
      {children}
    </MovieContext.Provider>
  );
}

// Custom hook for clean, easy consumption in components
export function useMovies() {
  return useContext(MovieContext);
}