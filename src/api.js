const TOKEN = process.env.REACT_APP_TMDB_TOKEN;

const options = {
  headers: {
    Authorization: `Bearer ${TOKEN}`,
  },
};

// Added mediaType parameter, defaulting to 'movie'
export const fetchMovies = async (query, genreId, mediaType = "movie") => {
  let url;
  
  if (query) {
    url = `https://api.themoviedb.org/3/search/${mediaType}?query=${query}`;
  } else if (genreId) {
    url = `https://api.themoviedb.org/3/discover/${mediaType}?with_genres=${genreId}`;
  } else {
    url = `https://api.themoviedb.org/3/${mediaType}/popular`;
  }

  const response = await fetch(url, options);
  const data = await response.json();
  return data.results;
};