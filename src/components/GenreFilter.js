const genres = [
    { id: "", name: "All Genres" },
    { id: 28, name: "Action" },
    { id: 35, name: "Comedy" },
    { id: 27, name: "Horror" },
    { id: 10749, name: "Romance" },
    { id: 878, name: "Sci-Fi" }
  ];
  
  const GenreFilter = ({ selectedGenre, onSelectGenre }) => {
    return (
      <select 
        className="genre-select"
        value={selectedGenre} 
        onChange={(e) => onSelectGenre(e.target.value)}
      >
        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>
    );
  };
  
  export default GenreFilter;