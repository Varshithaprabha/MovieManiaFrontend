const Footer = () => {
  return (
    <footer className="bg-black py-16 mt-20 border-t-4 border-purple-600">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">MovieMania</h3>
          <p className="text-gray-400 mt-4">Your ultimate cinematic universe.</p>
        </div>
        
        <div>
          <h4 className="text-xl font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-300">
            <li>Home</li>
            <li>Add Movie</li>
            <li>Reviews</li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-xl font-bold mb-4">Follow Us</h4>
          <div className="flex gap-6">
            <img src="https://img.icons8.com/fluency/48/instagram-new.png" alt="IG" />
            <img src="https://img.icons8.com/fluency/48/twitter.png" alt="Twitter" />
            <img src="https://img.icons8.com/fluency/48/youtube-play.png" alt="YT" />
          </div>
        </div>
        
        <div>
          <h4 className="text-xl font-bold mb-4">Featured This Week</h4>
          <div className="grid grid-cols-3 gap-2">
            {["https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMUBj4.jpg",
              "https://image.tmdb.org/t/p/w500/1qpUkUGoQYp5i3mptLZvB7cI9y.jpg",
              "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0.jpg"].map((url, i) => (
              <img key={i} src={url} alt="" className="rounded-lg shadow-lg hover:scale-110 transition" />
            ))}
          </div>
        </div>
      </div>
      <div className="text-center text-gray-500 mt-10">
        © 2025 MovieMania • Made with Love by Varshitha
      </div>
    </footer>
  );
};

export default Footer;