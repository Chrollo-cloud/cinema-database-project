import { ArrowLeft, Ticket, MapPin, Calendar, Clock, User, CreditCard } from 'lucide-react';
import { BookingData } from '../App';

interface OrderSummaryProps {
  bookingData: BookingData;
  onConfirm: () => void;
  onBack: () => void;
}

const paymentMethodNames: Record<string, string> = {
  'ovo': 'OVO',
  'gopay': 'GoPay',
  'dana': 'DANA',
  'transfer': 'Bank Transfer',
};

export function OrderSummary({ bookingData, onConfirm, onBack }: OrderSummaryProps) {
  const { movie, mall, schedule, seats, customer, paymentMethod } = bookingData;

  const subtotal = seats.length * (schedule?.price || 0);
  const adminFee = 5000;
  const total = subtotal + adminFee;

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-950 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-8">
          <span className="text-white">Order Summary</span>
          <p className="text-gray-400 mt-2">Review your booking details</p>
        </div>

        {/* Movie Info */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 mb-4">
          <div className="flex gap-4">
            <img
              src={movie?.image}
              alt={movie?.title}
              className="w-24 h-36 object-cover rounded"
            />
            <div className="flex-1">
              <span className="text-white">{movie?.title}</span>
              <p className="text-gray-400 text-sm mt-1">{movie?.genre}</p>
              <p className="text-gray-400 text-sm mt-1">{movie?.duration}</p>
            </div>
          </div>
        </div>

        {/* Booking Details */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 mb-4">
          <span className="text-white mb-4 block">Booking Details</span>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-gray-400 text-sm">Cinema</p>
                <p className="text-white text-sm mt-1">{mall?.name}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-gray-400 text-sm">Date</p>
                <p className="text-white text-sm mt-1">{schedule?.date}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-gray-400 text-sm">Time</p>
                <p className="text-white text-sm mt-1">
                  {schedule?.time} • {schedule?.studio}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Ticket className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-gray-400 text-sm">Seats</p>
                <p className="text-white text-sm mt-1">{seats.sort().join(', ')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Info */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 mb-4">
          <span className="text-white mb-4 block">Customer Information</span>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-red-500" />
              <p className="text-white text-sm">{customer?.name}</p>
            </div>
            <div className="flex items-center gap-3">
              <CreditCard className="w-5 h-5 text-red-500" />
              <p className="text-white text-sm">{customer?.email}</p>
            </div>
            <div className="flex items-center gap-3">
              <CreditCard className="w-5 h-5 text-red-500" />
              <p className="text-white text-sm">{customer?.phone}</p>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 mb-4">
          <span className="text-white mb-4 block">Payment Method</span>
          <p className="text-white text-sm">{paymentMethodNames[paymentMethod]}</p>
        </div>

        {/* Price Breakdown */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 mb-6">
          <span className="text-white mb-4 block">Price Details</span>

          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">
                Ticket ({seats.length}x) @ Rp {schedule?.price.toLocaleString('id-ID')}
              </span>
              <span className="text-white">Rp {subtotal.toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Admin Fee</span>
              <span className="text-white">Rp {adminFee.toLocaleString('id-ID')}</span>
            </div>
            <div className="border-t border-gray-800 pt-3 flex justify-between">
              <span className="text-white">Total</span>
              <span className="text-white">Rp {total.toLocaleString('id-ID')}</span>
            </div>
          </div>
        </div>

        <button
          onClick={onConfirm}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-4 rounded-lg transition-colors"
        >
          Confirm & Pay
        </button>
      </div>
    </div>
  );
}