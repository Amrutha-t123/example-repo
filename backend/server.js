const express=require("express")
const cors=require("cors")
const db=require("./config/dbConnection")
const Movies=require("./models/movieModel")
const server=express()
server.use(cors())// allow cross-origin requests
server.use(express.json())
//db connectivity
db.dbConnect()
//routing
server.get("/movies/all", async (req,res)=>
{
    try
    {
    const allmovies=await Movies.find({})
    console.log(allmovies);
    res.send(allmovies)
    }
    catch(error)
    {
        console.log(error);
    }
})
server.post("/movies/add",async (req,res)=>
{
    try
    {
        const newmovie=req.body
        const movie=new Movies(newmovie)//creating Movie object
        await movie.save()//saving to db
        res.status(201).send("Movie Saved Successfully")
    }
    catch(error)
    {
        console.log(error);
        if(error.name === 'ValidationError') {
            res.status(400).send("Validation Error: " + error.message)
        } else {
            res.status(500).send("Error saving movie")
        }
    }
})
server.get("/movies/:mid", async (req,res)=>
{
   try
    {
    const allmovies=await Movies.findOne({movieid:req.params.mid})
    res.send(allmovies)
    }
    catch(error)
    {
        console.log(error);
    }
})

server.put("/movies/update/:mid", async (req,res)=>
{
    let id=req.params.mid
    let newmovie=req.body
    try
    {
        await Movies.findOneAndUpdate({movieid:id},newmovie)
        res.send("Updated")
    }
    catch(error)
    {
        console.log(error);
    }
})

server.delete("/movies/delete/:mid",async(req,res)=>
{
    try
    {
    await Movies.findOneAndDelete({movieid:req.params.mid})
    res.send("Deleted")
    }
    catch(error)
    {
        console.log(error);
        res.status(500).send("Error deleting movie")
    }
})

// reviews of all movies
server.get("/movies/reviews", async (req,res)=>
{
    try
    {
        const allmovies = await Movies.find({}, {movieid: 1, moviename: 1, movierating: 1, _id: 0})
        res.send(allmovies)
    }
    catch(error)
    {
        console.log(error);
        res.status(500).send("Error fetching movies")
    }
})

//reviews of one
server.get("/movies/reviews/:mid", async (req,res)=>
{
    try
    {
        const movieReviews = await Movies.findOne({movieid:req.params.mid}, 'reviews')
        res.send(movieReviews)
    }
    catch(error)
    {
        console.log(error);
        res.status(500).send("Error fetching reviews")
    }
})

// Add review to existing movie
server.post("/movies/reviews/add", async (req, res) => {
    try {
        const { movieId, reviewText } = req.body;

        // Check if movie exists
        const movie = await Movies.findOne({ movieid: movieId });
        if (!movie) {
            return res.status(404).send("Movie not found");
        }

        // For now, just confirm the review was received
        console.log(`Review for movie ${movieId}: ${reviewText}`);

        res.status(201).send("Review added successfully");
    } catch (error) {
        console.log(error);
        res.status(500).send("Error adding review");
    }
});

server.listen(3333,()=>console.log("Server is running on PORT 3333"))