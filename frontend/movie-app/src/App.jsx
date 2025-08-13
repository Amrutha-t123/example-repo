// import { useState } from 'react'
import './App.css'
import MovieDetails from './components/MovieDetails'
import MovieForm from './components/MovieForm'
import MovieReview from './components/MovieReview'
import MovieSearch from './components/MovieSearch'

function App() {
 
  return (
    <>
      <MovieSearch />
      <MovieReview />
      <h1>Movie App</h1>
      <MovieDetails />
      <br />
      <MovieForm />

    </>
  )
}

export default App