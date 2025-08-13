import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from 'axios';
function MovieSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState([]);

  const handleSearch = async () => {
    try {
      const response = await axios.get(`http://localhost:3333/movies/search?name=${searchTerm}`);
      setMovies(response.data);
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  return (
    <>
    <div>
      <h2>Search Movies</h2>
      <form className="d-flex" onSubmit={(e) => { e.preventDefault(); handleSearch(); }}>
        <input
          type="text"
          placeholder="Search by movie name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      
      <button onClick={handleSearch}>Search</button>
      <div className="movie-list">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <div key={movie.movieid} className="movie-item">
              <h5>{movie.moviename}</h5>
              <p>Rating: {movie.movierating}</p>
            </div>
          ))
        ) : (
          <p>No movies found.</p>
        )}
      </div>
      </form>
    </div>
    </>
  );
}

export default MovieSearch;
