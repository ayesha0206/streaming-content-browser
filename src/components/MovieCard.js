const MovieCard = ({ title, year, rating, poster }) => {
    return (
      <div className="movie-card">
        <img src={poster} alt={title} />
        <h3>{title}</h3>
        <p>{year}</p>
        <p>⭐ {rating}</p>
      </div>
    );
  };
  
  export default MovieCard;