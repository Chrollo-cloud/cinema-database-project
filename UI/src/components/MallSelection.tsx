import { MapPin, ChevronRight, ArrowLeft } from 'lucide-react';
import { Movie, Mall } from '../App';

interface MallSelectionProps {
  movie: Movie;
  onMallSelect: (mall: Mall) => void;
  onBack: () => void;
}

const malls: Mall[] = [
  {
    id: '1',
    name: 'Level 21 Mall',
    location: 'Denpasar, Bali',
    distance: '2.5 km',
  },
  {
    id: '2',
    name: 'Beachwalk Mall',
    location: 'Kuta, Bali',
    distance: '4.2 km',
  },
  {
    id: '3',
    name: 'Mal Bali Galeria',
    location: 'Kuta, Bali',
    distance: '5.1 km',
  },
];

export function MallSelection({ movie, onMallSelect, onBack }: MallSelectionProps) {
  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-950 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
          <div className="flex items-center gap-4">
            <img
              src={movie.image}
              alt={movie.title}
              className="w-16 h-24 object-cover rounded"
            />
            <div>
              <span className="text-white">{movie.title}</span>
              <p className="text-gray-400 text-sm mt-1">{movie.genre}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <span className="text-white">Select Cinema</span>
          <p className="text-gray-400 mt-2">Choose your preferred location</p>
        </div>

        <div className="space-y-4">
          {malls.map((mall) => (
            <button
              key={mall.id}
              onClick={() => onMallSelect(mall)}
              className="w-full bg-gray-900 border border-gray-800 hover:border-red-500 rounded-lg p-6 flex items-center justify-between group transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center group-hover:bg-red-500/20 transition-colors">
                  <MapPin className="w-6 h-6 text-red-500" />
                </div>
                <div className="text-left">
                  <span className="text-white group-hover:text-red-500 transition-colors">
                    {mall.name}
                  </span>
                  <p className="text-gray-400 text-sm mt-1">{mall.location}</p>
                  <p className="text-gray-500 text-sm mt-1">{mall.distance} from you</p>
                </div>
              </div>
              <ChevronRight className="w-6 h-6 text-gray-600 group-hover:text-red-500 transition-colors" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}