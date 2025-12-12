import { useState } from 'react';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { Movie, Mall, Schedule } from '../App';

interface ScheduleSelectionProps {
  movie: Movie;
  mall: Mall;
  onScheduleSelect: (schedule: Schedule) => void;
  onBack: () => void;
}

const dates = [
  { id: '1', day: 'Mon', date: '9', month: 'Dec' },
  { id: '2', day: 'Tue', date: '10', month: 'Dec' },
  { id: '3', day: 'Wed', date: '11', month: 'Dec' },
  { id: '4', day: 'Thu', date: '12', month: 'Dec' },
  { id: '5', day: 'Fri', date: '13', month: 'Dec' },
  { id: '6', day: 'Sat', date: '14', month: 'Dec' },
  { id: '7', day: 'Sun', date: '15', month: 'Dec' },
];

const timeSlots: Schedule[] = [
  { id: '1', date: '', time: '10:00', price: 50000, studio: 'Studio 1' },
  { id: '2', date: '', time: '13:30', price: 50000, studio: 'Studio 2' },
  { id: '3', date: '', time: '16:00', price: 60000, studio: 'Studio 1' },
  { id: '4', date: '', time: '19:00', price: 70000, studio: 'Studio 2' },
  { id: '5', date: '', time: '21:30', price: 70000, studio: 'Studio 1' },
];

export function ScheduleSelection({ movie, mall, onScheduleSelect, onBack }: ScheduleSelectionProps) {
  const [selectedDate, setSelectedDate] = useState(dates[0]);

  const handleTimeSelect = (timeSlot: Schedule) => {
    const fullSchedule: Schedule = {
      ...timeSlot,
      date: `${selectedDate.day}, ${selectedDate.date} ${selectedDate.month}`,
    };
    onScheduleSelect(fullSchedule);
  };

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
              <p className="text-gray-400 text-sm mt-1">{mall.name}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Date Selection */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-red-500" />
            <span className="text-white">Select Date</span>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {dates.map((date) => (
              <button
                key={date.id}
                onClick={() => setSelectedDate(date)}
                className={`flex-shrink-0 px-6 py-4 rounded-lg border transition-all ${
                  selectedDate.id === date.id
                    ? 'bg-red-500 border-red-500 text-white'
                    : 'bg-gray-900 border-gray-800 text-gray-400 hover:border-gray-700'
                }`}
              >
                <div className="text-center">
                  <div className="text-sm">{date.day}</div>
                  <div className="mt-1">{date.date}</div>
                  <div className="text-xs mt-1">{date.month}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Time Selection */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-red-500" />
            <span className="text-white">Select Time</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {timeSlots.map((slot) => (
              <button
                key={slot.id}
                onClick={() => handleTimeSelect(slot)}
                className="bg-gray-900 border border-gray-800 hover:border-red-500 rounded-lg p-6 group transition-all"
              >
                <div className="text-center">
                  <span className="text-white group-hover:text-red-500 transition-colors">
                    {slot.time}
                  </span>
                  <p className="text-gray-400 text-sm mt-2">{slot.studio}</p>
                  <p className="text-gray-400 text-sm mt-1">
                    Rp {slot.price.toLocaleString('id-ID')}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}