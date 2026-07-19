const API_KEY = "229e487a68d29000eed9692132d41c75";
const BASE_URL = "https://api.themoviedb.org/3";

// Function to fetch popular/trending movies for the dashboard home page
// Updated function to pull down dynamically requested categories
export const getTrendingMovies = async (category = "popular") => {
  try {
    const response = await fetch(`${BASE_URL}/movie/${category}?api_key=${API_KEY}`);
    if (!response.ok) {
      throw new Error("Failed to fetch categorized movies.");
    }
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("API Fetch Error:", error);
    return [];
  }
};
// Function to search for movies by a text query
export const searchMovies = async (query) => {
  try {
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    if (!response.ok) {
      throw new Error("Failed to search movies.");
    }
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Search API Error:", error);
    return [];
  }
};
// Function to fetch full details of a specific movie by ID
export const getMovieDetails = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`);
    if (!response.ok) {
      throw new Error("Failed to fetch movie details.");
    }
    return await response.json();
  } catch (error) {
    console.error("Details API Error:", error);
    return null;
  }
};