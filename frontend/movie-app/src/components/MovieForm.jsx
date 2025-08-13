import { useState } from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import axios from 'axios';
function MovieForm() {
    // const [formData, setFormData] = useState({
    //     movieid: '',
    //     moviename: '',
    //     moviedescription: '',
    //     movierating: ''
    // });
    const[movieid, setMovieid] = useState(0);
    const[moviename, setMoviename] = useState("");
    const[moviedescription, setMoviedescription] = useState("");
    const[movierating, setMovierating] = useState(0);
    const handleChange = (e) => setMovieid(e.target.value);
    const handleNameChange = (e) => setMoviename(e.target.value);
    const handleDescriptionChange = (e) => setMoviedescription(e.target.value);
    const handleRatingChange = (e) => setMovierating(e.target.value);

    const handleSubmit = (e) => {
        e.preventDefault();
        
        const newMovie = {
            movieid: movieid,
            moviename: moviename,
            moviedescription: moviedescription,
            movierating: movierating
        };

        // Log to console
        console.log('Movie Data:', newMovie);
        axios.post("http://localhost:3333/movies/add", newMovie)
            .then((resp) => alert(resp.data))
        // Also show in alert
        alert(`Form submitted! Check console for data.`);
    };

    return (
        <div>
            <h2>Add New Movie</h2>
            
            <form onSubmit={handleSubmit} className="form">
                <div>
                    <label className='form-label'>Movie ID:</label><br/>
                    <input className='form-control'
                        type="number"
                        name="movieid"
                        value={movieid}
                        onChange={handleChange}
                        required
                        min ="1"
                    />
                </div><br/>

                <div>
                    <label className='form-label'>Movie Name:</label><br/>
                    <input
                        className='form-control'
                        type="text"
                        name="moviename"
                        value={moviename}
                        onChange={handleNameChange}
                        required
                    />
                </div><br/>

                <div>
                    <label className='form-label'>Movie Description:</label><br/>
                    <textarea
                        className='form-control'
                        name="moviedescription"
                        value={moviedescription}
                        onChange={handleDescriptionChange}
                        required
                        rows="3"
                    />
                </div><br/>

                <div>
                    <label className='form-label'>Movie Rating (1-10):</label><br/>
                    <input
                        className='form-control'
                        type="number"
                        name="movierating"
                        value={movierating}
                        onChange={handleRatingChange}
                        required
                        min="1"
                        max="10"
                        step="0.1"
                    />
                </div><br/>

                <button type="submit">Add Movie</button>
            </form>
        </div>
    );
}

export default MovieForm;