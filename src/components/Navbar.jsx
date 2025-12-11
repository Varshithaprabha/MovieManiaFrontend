import { Link } from 'react-router-dom';
import { faHome, faPlus, faStar, faFilm } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-purple-800 via-pink-700 to-red-800 shadow-2xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center flex">
        <Link to="/" className="text-4xl font-bold text-white drop-shadow-lg flex items-center gap-3">
          <FontAwesomeIcon icon={faFilm} className="text-yellow-400" />
          MovieMania
        </Link>

        <div className="flex gap-8 text-white text-lg font-medium">
          <Link to="/" className="hover:text-yellow-300 transition flex items-center gap-2">
            <FontAwesomeIcon icon={faHome} /> Home
          </Link>
          <Link to="/add" className="btn-primary rounded-full px-8 py-3 flex items-center gap-2">
            <FontAwesomeIcon icon={faPlus} /> Add Movie
          </Link>
          <Link to="/reviews" className="hover:text-yellow-300 transition flex items-center gap-2">
            <FontAwesomeIcon icon={faStar} /> Reviews
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;