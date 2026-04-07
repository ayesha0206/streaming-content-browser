const SearchBar = ({ query, onSearch }) => {
    return (
      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => onSearch(e.target.value)}
      />
    );
  };
  
  export default SearchBar;