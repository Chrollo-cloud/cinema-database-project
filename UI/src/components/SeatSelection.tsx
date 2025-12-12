import { useState } from 'react';
import { ArrowLeft, User } from 'lucide-react';
import { Movie, Mall, Schedule } from '../App';

interface SeatSelectionProps {
  movie: Movie;
  mall: Mall;
  schedule: Schedule;
  onSeatsConfirm: (seats: string[]) => void;
  onBack: () => void;
}

const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const seatsPerRow = 12;

const occupiedSeats = ['A5', 'A6', 'B7', 'C4', 'C5', 'C6', 'D8', 'E5', 'E6', 'F3', 'F4'];

export function SeatSelection({ movie, mall, schedule, onSeatsConfirm, onBack }: SeatSelectionProps) {
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  const toggleSeat = (seatId: string) => {
    if (occupiedSeats.includes(seatId)) return;

    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((id) => id !== seatId)
        : [...prev, seatId]
    );
  };

  const getSeatStatus = (seatId: string) => {
    if (occupiedSeats.includes(seatId)) return 'occupied';
    if (selectedSeats.includes(seatId)) return 'selected';
    return 'available';
  };

  const totalPrice = selectedSeats.length * schedule.price;

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-950 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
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
              <p className="text-gray-400 text-sm mt-1">
                {mall.name} • {schedule.date} • {schedule.time}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Screen */}
        <div className="mb-12">
          <div className="max-w-3xl mx-auto">
            <div className="h-2 bg-gradient-to-r from-transparent via-gray-600 to-transparent rounded-full mb-3"></div>
            <p className="text-center text-gray-500 text-sm">SCREEN</p>
          </div>
        </div>

        {/* Seats */}
        <div className="mb-8 overflow-x-auto">
          <div className="min-w-max mx-auto max-w-4xl">
            {rows.map((row) => (
              <div key={row} className="flex items-center justify-center gap-2 mb-3">
                <span className="w-8 text-gray-400 text-sm text-center">{row}</span>
                <div className="flex gap-2">
                  {Array.from({ length: seatsPerRow }, (_, i) => {
                    const seatNumber = i + 1;
                    const seatId = `${row}${seatNumber}`;
                    const status = getSeatStatus(seatId);

                    return (
                      <button
                        key={seatId}
                        onClick={() => toggleSeat(seatId)}
                        disabled={status === 'occupied'}
                        className={`w-8 h-8 rounded-t-lg text-xs flex items-center justify-center transition-all ${
                          status === 'available'
                            ? 'bg-gray-700 hover:bg-gray-600 text-gray-400'
                            : status === 'selected'
                            ? 'bg-red-500 text-white scale-110'
                            : 'bg-gray-900 text-gray-800 cursor-not-allowed'
                        }`}
                      >
                        <User className="w-4 h-4" />
                      </button>
                    );
                  })}
                </div>
                <span className="w-8 text-gray-400 text-sm text-center">{row}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-8 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gray-700 rounded-t-lg"></div>
            <span className="text-gray-400 text-sm">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-red-500 rounded-t-lg"></div>
            <span className="text-gray-400 text-sm">Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gray-900 rounded-t-lg"></div>
            <span className="text-gray-400 text-sm">Occupied</span>
          </div>
        </div>

        {/* Summary */}
        {selectedSeats.length > 0 && (
          <div className="max-w-2xl mx-auto bg-gray-900 border border-gray-800 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-white">Selected Seats</span>
                <p className="text-gray-400 text-sm mt-1">
                  {selectedSeats.sort().join(', ')}
                </p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-sm">Total</p>
                <span className="text-white">
                  Rp {totalPrice.toLocaleString('id-ID')}
                </span>
              </div>
            </div>
            <button
              onClick={() => onSeatsConfirm(selectedSeats)}
              className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg transition-colors"
            >
              Continue to Customer Info
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
