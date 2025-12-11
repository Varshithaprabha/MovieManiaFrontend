// src/components/FeaturedCarousel.jsx
import { useState, useEffect } from 'react';

const movies = [
  { title: "Dune: Part Two",        img: "https://image.tmdb.org/t/p/w1280/8cdWjvZQUExUUTzyp4t6EDMUBj4.jpg" },
  { title: "Deadpool & Wolverine", img: "https://image.tmdb.org/t/p/w1280/yDHYTfA3R0jFYba16jBB1aw6qlY.jpg" },
  { title: "Inside Out 2",         img: "https://image.tmdb.org/t/p/w1280/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg" },
  { title: "Oppenheimer",          img: "https://image.tmdb.org/t/p/w1280/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg" },
  { title: "The Batman",           img: "https://image.tmdb.org/t/p/w1280/74xTEgt7R36Fpooo50r9T25onhq.jpg" }
];

const FeaturedCarousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % movies.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-96 md:h-screen overflow-hidden">
      {/* Background Images */}
      {movies.map((movie, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === current ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
        >
          <img
            src={movie.img}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        </div>
      ))}

      {/* Text Overlay */}
      <div className="absolute inset-0 flex items-center justify-center md:justify-start">
        <div className="text-center md:text-left md:ml-20 max-w-4xl px-6">
          <h1 className="text-5xl md:text-8xl font-extrabold text-white drop-shadow-2xl mb-6 animate__animated animate__fadeInUp">
            {movies[current].title}
          </h1>
          <p className="text-xl md:text-3xl text-gray-200 mb-10 animate__animated animate__fadeInUp animate__delay-1s">
            Now Streaming in MovieMania Collection
          </p>
          <button className="bg-gradient-to-r from-pink-600 to-purple-700 text-white px-10 py-5 rounded-full text-xl font-bold shadow-2xl hover:scale-110 transition transform">
            Watch Now
          </button>
        </div>
      </div>

      {/* Dots Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
        {movies.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-3 rounded-full transition-all duration-500 ${
              i === current ? 'bg-white w-12' : 'bg-white/40 w-3'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default FeaturedCarousel;