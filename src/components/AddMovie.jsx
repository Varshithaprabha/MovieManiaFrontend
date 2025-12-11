import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const AddMovie = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '', genre: '', description: '', poster_url: '', rating: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('https://moviemaniabackend-zxb7.onrender.com', formData);
      toast.success('Movie Added Successfully!', {
        style: { background: '#10b981', color: 'white' },
        icon: 'Success'
      });
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      toast.error('Failed to add movie');
    }
  };

  return (
    <div className="py-20 px-4">
      <div className="max-w-2xl mx-auto bg-gradient-to-br from-purple-800 to-pink-800 rounded-3xl shadow-2xl p-10">
        <h2 className="text-4xl font-bold text-center mb-8 text-yellow-300">Add New Movie</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <input name="title" placeholder="Movie Title" onChange={handleChange} required
            className="w-full px-6 py-4 rounded-xl bg-white/20 backdrop-blur text-white placeholder-gray-300 focus:ring-4 focus:ring-yellow-400" />
          
          <input name="genre" placeholder="Genre (e.g., Action, Drama)" onChange={handleChange} required
            className="w-full px-6 py-4 rounded-xl bg-white/20 backdrop-blur text-white placeholder-gray-300 focus:ring-4 focus:ring-pink-400" />
          
          <textarea name="description" placeholder="Description" rows="4" onChange={handleChange}
            className="w-full px-6 py-4 rounded-xl bg-white/20 backdrop-blur text-white placeholder-gray-300 focus:ring-4 focus:ring-purple-400" />
          
          <input name="poster_url" placeholder="Poster URL (e.g., https://image.tmdb.org/...)" onChange={handleChange}
            className="w-full px-6 py-4 rounded-xl bg-white/20 backdrop-blur text-white placeholder-gray-300" />
          
          <input name="rating" type="number" step="0.1" min="0" max="10" placeholder="Rating (0-10)" onChange={handleChange} required
            className="w-full px-6 py-4 rounded-xl bg-white/20 backdrop-blur text-white placeholder-gray-300" />
          
          <button type="submit" className="w-full bg-gradient-to-r from-green-500 to-teal-600 py-5 rounded-xl text-xl font-bold hover:from-green-600 hover:to-teal-700 transform hover:scale-105 transition">
            Add Movie
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddMovie;