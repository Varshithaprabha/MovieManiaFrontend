import React, { useState, useEffect } from 'react';

const ReviewForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', movieTitle: '', rating: '' });
  const [errors, setErrors] = useState({});
  const [location, setLocation] = useState('');

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => setLocation(`Lat: ${pos.coords.latitude}, Long: ${pos.coords.longitude}`),
        err => console.error(err)
      );
    }
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Required';
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.movieTitle) newErrors.movieTitle = 'Required';
    if (!formData.rating || isNaN(formData.rating) || formData.rating < 1 || formData.rating > 10) newErrors.rating = 'Rating 1-10';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log('Form submitted:', formData);  // Or POST to endpoint
      // Reset form if needed
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <p className="mb-4">Your location: {location || 'Permission denied'}</p>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} className="border p-2 mb-2 w-full" />
        {errors.name && <p className="text-red-500">{errors.name}</p>}
        <input name="email" placeholder="Email" onChange={handleChange} className="border p-2 mb-2 w-full" />
        {errors.email && <p className="text-red-500">{errors.email}</p>}
        <input name="movieTitle" placeholder="Movie Title" onChange={handleChange} className="border p-2 mb-2 w-full" />
        {errors.movieTitle && <p className="text-red-500">{errors.movieTitle}</p>}
        <input name="rating" type="number" placeholder="Rating (1-10)" onChange={handleChange} className="border p-2 mb-2 w-full" />
        {errors.rating && <p className="text-red-500">{errors.rating}</p>}
        <button type="submit" className="bg-blue-500 text-white p-2">Submit Review</button>
      </form>
    </div>
  );
};

export default ReviewForm;