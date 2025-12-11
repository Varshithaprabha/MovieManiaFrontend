import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const EditMovie = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({ title: '', genre: '', description: '', poster_url: '', rating: '' });
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`https://moviemaniabackend-zxb7.onrender.com/movies/${id}`)
      .then(res => setFormData(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`https://moviemaniabackend-zxb7.onrender.com/movies/${id}`, formData)
      .then(() => navigate('/'))
      .catch(err => console.error(err));
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 max-w-md mx-auto">
      {/* Similar form fields as AddMovie */}
      <input name="title" value={formData.title} onChange={handleChange} className="border p-2 mb-2 w-full" required />
      <input name="genre" value={formData.genre} onChange={handleChange} className="border p-2 mb-2 w-full" required />
      <textarea name="description" value={formData.description} onChange={handleChange} className="border p-2 mb-2 w-full" />
      <input name="poster_url" value={formData.poster_url} onChange={handleChange} className="border p-2 mb-2 w-full" />
      <input name="rating" type="number" step="0.1" value={formData.rating} onChange={handleChange} className="border p-2 mb-2 w-full" required />
      <button type="submit" className="bg-green-500 text-white p-2">Update Movie</button>
    </form>
  );
};

export default EditMovie;