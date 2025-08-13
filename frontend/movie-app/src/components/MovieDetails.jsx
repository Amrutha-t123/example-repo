import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from 'axios';

function MovieDetails() {
  const [movies, setMovies] = useState([]);
  const [sortOrder, setSortOrder] = useState('asc');

  const fetchMovies = () => {
    axios.get("http://localhost:3333/movies/all")
      .then(resp => setMovies(resp.data));
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleDelete = (movieid) => {
    axios.delete(`http://localhost:3333/movies/delete/${movieid}`)
      .then(() => {
        alert('Movie deleted successfully!');
        fetchMovies();
      });
  };

  // Sort by movie ID only
  const getSortedMovies = () => {
    return [...movies].sort((a, b) => {
      const aValue = Number(a.movieid);
      const bValue = Number(b.movieid);
      
      if (sortOrder === 'asc') {
        return aValue - bValue;
      } else {
        return bValue - aValue;
      }
    });
  };

  return (
    <>
      <div>
        <h2>Movie Details</h2>
        
        {/* Sort Controls for Movie ID only */}
        <div className="mb-3">
          <label className="form-label">Sort by Movie ID: </label>
          <button 
            className="btn btn-outline-secondary btn-sm mx-2"
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
          >
            {sortOrder === 'asc' ? '↑ Ascending' : '↓ Descending'}
          </button>
        </div>

        <table border="1" className="table table-striped">
          <thead>
            <tr>
              <th>
                Movie ID {sortOrder === 'asc' ? '↑' : '↓'}
              </th>
              <th>Movie Name</th>
              <th>Movie Description</th>
              <th>Movie Rating</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {getSortedMovies().length === 0 ? (
              <tr>
                <td colSpan="5">No movies found</td>
              </tr>
            ) : (
              getSortedMovies().map((movie) => (
                <tr key={movie.movieid || movie._id}>
                  <td>{movie.movieid}</td>
                  <td>{movie.moviename}</td>
                  <td>{movie.moviedescription}</td>
                  <td>{movie.movierating}</td>
                  <td>
                    <button onClick={() => handleDelete(movie.movieid)} className="btn btn-danger btn-sm">Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
export default MovieDetails;
