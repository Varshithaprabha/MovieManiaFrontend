// src/components/Hero.jsx
import FeaturedCarousel from './FeaturedCarousel';

const Hero = () => {
  return (
    <>
      <FeaturedCarousel />
      <div className="relative -mt-32 z-10 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {['Trending Now', 'Top Rated', 'New Releases', 'Coming Soon'].map((text, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center hover:scale-110 transition transform">
              <div className="text-5xl mb-4">
                {i === 0 && 'Fire'} {i === 1 && 'Star'} {i === 2 && 'Plus'} {i === 3 && 'Calendar'}
              </div>
              <p className="text-xl font-bold">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Hero;