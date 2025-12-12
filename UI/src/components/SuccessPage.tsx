import { CheckCircle, Download, Home, Ticket } from 'lucide-react';
import { BookingData } from '../App';

interface SuccessPageProps {
  bookingData: BookingData;
  onBackToHome: () => void;
}

export function SuccessPage({ bookingData, onBackToHome }: SuccessPageProps) {
  const { movie, mall, schedule, seats } = bookingData;
  const bookingId = `BK${Date.now().toString().slice(-8)}`;

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full">
        {/* Success Animation */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-green-500/10 rounded-full mb-6">
            <CheckCircle className="w-16 h-16 text-green-500" />
          </div>
          <span className="text-white mb-2 block">Booking Successful!</span>
          <p className="text-gray-400">
            Your tickets have been confirmed. Check your email for details.
          </p>
        </div>

        {/* Ticket */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden mb-6">
          {/* Top Section */}
          <div className="p-6 border-b border-dashed border-gray-800">
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
              <Ticket className="w-4 h-4" />
              <span>Booking ID: {bookingId}</span>
            </div>

            <div className="flex gap-4 mb-6">
              <img
                src={movie?.image}
                alt={movie?.title}
                className="w-20 h-28 object-cover rounded"
              />
              <div>
                <span className="text-white">{movie?.title}</span>
                <p className="text-gray-400 text-sm mt-1">{movie?.genre}</p>
                <p className="text-gray-400 text-sm mt-1">{movie?.duration}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-400 text-sm">Cinema</p>
                <p className="text-white text-sm mt-1">{mall?.name}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Studio</p>
                <p className="text-white text-sm mt-1">{schedule?.studio}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Date</p>
                <p className="text-white text-sm mt-1">{schedule?.date}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Time</p>
                <p className="text-white text-sm mt-1">{schedule?.time}</p>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="p-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-400 text-sm">Seats</p>
                <p className="text-white mt-1">{seats.sort().join(', ')}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-sm">Total Tickets</p>
                <p className="text-white">{seats.length}</p>
              </div>
            </div>
          </div>

          {/* Barcode Placeholder */}
          <div className="bg-white p-6 flex items-center justify-center">
            <div className="flex gap-1">
              {Array.from({ length: 40 }).map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-black"
                  style={{ height: `${Math.random() * 40 + 40}px` }}
                ></div>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <button
            onClick={onBackToHome}
            className="flex-1 bg-gray-900 border border-gray-800 hover:border-gray-700 text-white py-4 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </button>
          <button className="flex-1 bg-red-500 hover:bg-red-600 text-white py-4 rounded-lg transition-colors flex items-center justify-center gap-2">
            <Download className="w-5 h-5" />
            Download Ticket
          </button>
        </div>

        <p className="text-center text-gray-500 text-sm mt-6">
          Please show this ticket at the cinema entrance
        </p>
      </div>
    </div>
  );
}
