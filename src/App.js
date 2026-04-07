import "./App.css";
import { useState, useEffect } from "react";
import MovieCard from "./components/MovieCard";
import SearchBar from "./components/SearchBar";
import GenreFilter from "./components/GenreFilter";
import { fetchMovies } from "./api";

function App() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState(""); 
  const [mediaType, setMediaType] = useState("movie"); // NEW STATE
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    // Pass the new mediaType state to the API
    fetchMovies(query, genre, mediaType).then((results) => setMovies(results));
  }, [query, genre, mediaType]);

  return (
    <div>
      <header className="app-header">
        <div className="logo">
          <span className="logo-icon">▶</span>
          <h1>Streaming Browser</h1>
        </div>
        
        <div className="controls">
          {/* NEW TOGGLE FOR MOVIE / TV */}
          <select 
            className="genre-select type-toggle"
            value={mediaType}
            onChange={(e) => {
              setMediaType(e.target.value);
              setQuery(""); // Reset search when switching
              setGenre(""); // Reset genre when switching
            }}
          >
            <option value="movie">Movies</option>
            <option value="tv">TV Shows</option>
          </select>

          <SearchBar 
            query={query} 
            onSearch={(q) => {
              setQuery(q);
              setGenre(""); 
            }} 
          />
          <GenreFilter 
            selectedGenre={genre} 
            onSelectGenre={(g) => {
              setGenre(g);
              setQuery(""); 
            }} 
          />
        </div>
      </header>

      <div className="movies-grid">
        {movies.map((item) => (
          <MovieCard
            key={item.id}
            // Fallback logic: if title doesn't exist, use name (for TV)
            title={item.title || item.name}
            // Same for release dates
            year={(item.release_date || item.first_air_date)?.slice(0, 4)}
            rating={item.vote_average?.toFixed(1)}
            poster={
              item.poster_path
                ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                : null
            }
          />
        ))}
      </div>
    </div>
  );
}

export default App;