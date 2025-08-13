import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from 'axios';
function MovieReview() {
    const [movieid, setMovieid] = useState('');
    const [reviewText, setReviewText] = useState('');
    const [reviews, setReviews] = useState([]);
    const [message, setMessage] = useState('');
    
    const handleMovieIdChange = (e) => setMovieid(e.target.value);
    const handleReviewTextChange = (e) => setReviewText(e.target.value);

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const response = await axios.get("http://localhost:3333/movies/reviews");
                setReviews(response.data);
            } catch (error) {
                console.error("Error fetching reviews:", error);
            }
        };

        fetchReviews();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Check if movie ID and review text are provided
        if (!movieid || !reviewText) {
            setMessage('Please enter both Movie ID and Review');
            return;
        }

        // Create review data
        const reviewData = {
            movieId: parseInt(movieid),
            reviewText: reviewText
        };

        // Submit the review to the server
        axios.post("http://localhost:3333/movies/reviews/add", reviewData)
            .then((response) => {
                setMessage('Review submitted successfully!');
                setMovieid('');
                setReviewText('');
                console.log("Review submitted:", response.data);
            })
            .catch((error) => {
                setMessage('Error submitting review: ' + error.message);
                console.error("Error submitting review:", error);
            });
    };

    return (
        <div className="container mt-4">
            <h2>Add Movie Review</h2>
            
            {/* Success/Error Message */}
            {message && (
                <div className={`alert ${message.includes('Error') ? 'alert-danger' : 'alert-success'}`}>
                    {message}
                </div>
            )}
            
            {/* Review Form */}
            <form onSubmit={handleSubmit} className="mb-4">
                <div className="mb-3">
                    <label htmlFor="movieId" className="form-label">Movie ID:</label>
                    <input
                        type="number"
                        id="movieId"
                        className="form-control"
                        value={movieid}
                        onChange={handleMovieIdChange}
                        placeholder="Enter existing movie ID"
                        required
                    />
                </div>
                
                <div className="mb-3">
                    <label htmlFor="reviewText" className="form-label">Write Your Review:</label>
                    <textarea
                        id="reviewText"
                        className="form-control"
                        rows="4"
                        value={reviewText}
                        onChange={handleReviewTextChange}
                        placeholder="Write your movie review here..."
                        required
                    />
                </div>
                
                <button type="submit" className="btn btn-primary">
                    Submit Review
                </button>
            </form>

            {/* Display Existing Movies with Ratings */}
            <div>
                <h3>Existing Movies (Available for Review)</h3>
                {reviews.length > 0 ? (
                    <div className="row">
                        {reviews.map((movie, index) => (
                            <div key={movie.movieid || index} className="col-md-4 mb-3">
                                <div className="card">
                                    <div className="card-body">
                                        <h5 className="card-title">{movie.moviename}</h5>
                                        <p className="card-text">
                                            <strong>Movie ID:</strong> {movie.movieid}<br/>
                                            <strong>Rating:</strong> <span className="badge bg-warning">{movie.movierating}</span>
                                        </p>
                                        <small className="text-muted">Use Movie ID above to write a review</small>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p>No movies found.</p>
                )}
            </div>
        </div>
    );
}

export default MovieReview;
