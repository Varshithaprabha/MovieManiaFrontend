import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    axios.get('https://moviemaniabackend-zxb7.onrender.com/movies')
      .then(res => setMovies(res.data))
      .catch(err => console.error(err));
  }, []);

  const filtered = movies.filter(movie =>
    movie.title.toLowerCase().includes(search.toLowerCase()) ||
    movie.genre.toLowerCase().includes(search.toLowerCase())
  );

  const deleteMovie = (id) => {
    axios.delete(`https://moviemaniabackend-zxb7.onrender.com/movies/${id}`)
      .then(() => setMovies(movies.filter(m => m.id !== id)));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-center text-white mb-8 drop-shadow-lg">
          MovieMania Collection
        </h1>

        <input
          type="text"
          placeholder="Search movies by title or genre..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-2xl mx-auto block px-6 py-4 rounded-full text-lg shadow-2xl focus:ring-4 focus:ring-pink-400 outline-none mb-10"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filtered.map(movie => (
            <div key={movie.id} className="card group">
              <div className="h-96 overflow-hidden">
                <img 
                  src={movie.poster_url || "https://via.placeholder.com/400x600?text=No+Poster"} 
                  alt={movie.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <div className="p-6 bg-gradient-to-t from-black/80 to-transparent -mt-20 relative z-10">
                <h3 className="text-2xl font-bold text-white mb-2">{movie.title}</h3>
                <p className="text-pink-300 font-medium mb-3">{movie.genre} • ⭐ {movie.rating}/10</p>
                <p className="text-gray-200 text-sm mb-4 line-clamp-2">{movie.description}</p>
                
                <div className="flex gap-3">
                  <Link to={`/movies/${movie.id}`} className="flex-1 text-center bg-white/20 backdrop-blur py-2 rounded-lg text-white hover:bg-white/40 transition">
                    View Details
                  </Link>
                  <Link to={`/edit/${movie.id}`} className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition">
                    Edit
                  </Link>
                  <button onClick={() => deleteMovie(movie.id)} className="btn-danger">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center text-white text-2xl mt-20">
            No movies found. Add your first movie!
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieList;