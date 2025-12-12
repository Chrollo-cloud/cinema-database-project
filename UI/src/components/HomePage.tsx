import { Film, Clock, Star } from 'lucide-react';
import { Movie } from '../App';
import avengersImg from "figma:asset/ab7486552225c739fa30bebe70f4b0d8e28caeb6.png";
import spidermanImg from "figma:asset/1102b68305eee2775d38a9132e8ec246d1aed2e2.png";
import batmanImg from "figma:asset/b3d8648c7f2073006d60592f7ad7f0c6c060dc96.png";

interface HomePageProps {
  onMovieSelect: (movie: Movie) => void;
}

const movies: Movie[] = [
  {
    id: '1',
    title: 'Avengers',
    genre: 'Action, Adventure',
    duration: '142 min',
    rating: '8.5',
    image: avengersImg,
  },
  {
    id: '2',
    title: 'Spiderman',
    genre: 'Action, Adventure',
    duration: '128 min',
    rating: '9.1',
    image: spidermanImg,
  },
  {
    id: '3',
    title: 'Batman',
    genre: 'Action, Thriller',
    duration: '156 min',
    rating: '8.8',
    image: batmanImg,
  },
];

export function HomePage({ onMovieSelect }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <Film className="w-8 h-8 text-red-500" />
            <span className="text-white">CineBook</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <span className="text-white">Now Showing</span>
          <p className="text-gray-400 mt-2">Select a movie to book your tickets</p>
        </div>

        {/* Movies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {movies.map((movie) => (
            <div
              key={movie.id}
              onClick={() => onMovieSelect(movie)}
              className="group cursor-pointer bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-red-500 transition-all duration-300 hover:shadow-xl hover:shadow-red-500/20"
            >
              <div className="aspect-[2/3] overflow-hidden bg-gray-800">
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5">
                <span className="text-white mb-2 group-hover:text-red-500 transition-colors">
                  {movie.title}
                </span>
                <p className="text-gray-400 text-sm mb-4">{movie.genre}</p>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-gray-400">
                    <Clock className="w-4 h-4" />
                    <span>{movie.duration}</span>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-yellow-500" />
                    <span>{movie.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}