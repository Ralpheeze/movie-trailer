const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

// Function to fetch data with error handling
const fetchData = async (url) => {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    if (!data.results || data.results.length === 0) {
      throw new Error("No results found");
    }

    return data.results;
  } catch (error) {
    console.error("Fetch error:", error.message);
    return { error: error.message }; // Return error message to handle it in UI
  }
};

// Fetch trending movies
export const getTrendingMovies = async () => {
  return fetchData(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`);
};

// Search movies
export const searchMovies = async (query) => {
  if (!query.trim()) return { error: "Search query cannot be empty" }; // Prevent empty searches
  return fetchData(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`);
};

// Fetch movie videos
export const getMovieVideos = async (movieId) => {
    return fetchData(`${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`);
  };

  // Get movie details by ID
export const getMovieDetails = async (movieId) => {
    try {
      const response = await fetch(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`);
      if (!response.ok) throw new Error(`Error ${response.status}: ${response.statusText}`);
    //   console.log("movie info", response.json())
      return await response.json();
    } catch (error) {
      console.error("Fetch error:", error.message);
      return { error: error.message };
    }
  };
  

  // Get movie trailer
export const getMovieTrailer = async (movieId) => {
    try {
      const response = await fetch(`${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`);
      if (!response.ok) throw new Error(`Error ${response.status}: ${response.statusText}`);
      return await response.json();
    } catch (error) {
      console.error("Fetch error:", error.message);
      return { error: error.message };
    }
  };

  export const getMoviesByGenre = async (genreId) => {
    const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
    const url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&sort_by=popularity.desc`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        return data.results || [];
    } catch (error) {
        console.error("Error fetching movies by genre:", error);
        return [];
    }
};

  
