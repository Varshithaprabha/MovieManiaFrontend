import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    axios.get(`https://moviemaniabackend-zxb7.onrender.com/movies/${id}`)
      .then(res => setMovie(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!movie) return <div>Loading...</div>;

  return (
    <div className="p-4 max-w-md mx-auto bg-white rounded shadow">
      <img src={movie.poster_url} alt={movie.title} className="w-full" />
      <h2 className="text-2xl font-bold">{movie.title}</h2>
      <p>Genre: {movie.genre}</p>
      <p>Rating: {movie.rating}</p>
      <p>{movie.description}</p>
    </div>
  );
};

export default MovieDetails;