import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MovieList from './components/MovieList';
import AddMovie from './components/AddMovie';
import EditMovie from './components/EditMovie';
import MovieDetails from './components/MovieDetails';
import ReviewForm from './components/ReviewForm';
import Footer from './components/Footer';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
        <Toaster position="top-center" />
        <Navbar />
        <Hero />
        
        <Routes>
          <Route path="/" element={<MovieList />} />
          <Route path="/add" element={<AddMovie />} />
          <Route path="/edit/:id" element={<EditMovie />} />
          <Route path="/movies/:id" element={<MovieDetails />} />
          <Route path="/reviews" element={<ReviewForm />} />
        </Routes>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;