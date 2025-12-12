import { useState } from 'react';
import { HomePage } from './components/HomePage';
import { MallSelection } from './components/MallSelection';
import { ScheduleSelection } from './components/ScheduleSelection';
import { SeatSelection } from './components/SeatSelection';
import { CustomerInfo } from './components/CustomerInfo';
import { PaymentMethod } from './components/PaymentMethod';
import { OrderSummary } from './components/OrderSummary';
import { SuccessPage } from './components/SuccessPage';
import { useEffect } from "react";


export interface Movie {
  id: string;
  title: string;
  genre: string;
  duration: string;
  rating: string;
  image: string;
}

export interface Mall {
  id: string;
  name: string;
  location: string;
  distance: string;
}

export interface Schedule {
  id: string;
  date: string;
  time: string;
  price: number;
  studio: string;
}

export interface CustomerData {
  name: string;
  email: string;
  phone: string;
}

export interface BookingData {
  movie: Movie | null;
  mall: Mall | null;
  schedule: Schedule | null;
  seats: string[];
  customer: CustomerData | null;
  paymentMethod: string;
}

export default function App() {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState<BookingData>({
    movie: null,
    mall: null,
    schedule: null,
    seats: [],
    customer: null,
    paymentMethod: '',
  });


  
  const handleMovieSelect = (movie: Movie) => {
    setBookingData({ ...bookingData, movie });
    setStep(2);
  };

  const handleMallSelect = (mall: Mall) => {
    setBookingData({ ...bookingData, mall });
    setStep(3);
  };

  const handleScheduleSelect = (schedule: Schedule) => {
    setBookingData({ ...bookingData, schedule });
    setStep(4);
  };

  const handleSeatsSelect = (seats: string[]) => {
    setBookingData({ ...bookingData, seats });
    setStep(5);
  };

  const handleCustomerInfo = (customer: CustomerData) => {
    setBookingData({ ...bookingData, customer });
    setStep(6);
  };

  const handlePaymentSelect = (paymentMethod: string) => {
    setBookingData({ ...bookingData, paymentMethod });
    setStep(7);
  };

  const handleConfirmOrder = () => {
    setStep(8);
  };

  const handleBackToHome = () => {
    setBookingData({
      movie: null,
      mall: null,
      schedule: null,
      seats: [],
      customer: null,
      paymentMethod: '',
    });
    setStep(1);
  };

  const goBack = () => {
    setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-gray-950">
      {step === 1 && <HomePage onMovieSelect={handleMovieSelect} />}
      {step === 2 && (
        <MallSelection
          movie={bookingData.movie!}
          onMallSelect={handleMallSelect}
          onBack={goBack}
        />
      )}
      {step === 3 && (
        <ScheduleSelection
          movie={bookingData.movie!}
          mall={bookingData.mall!}
          onScheduleSelect={handleScheduleSelect}
          onBack={goBack}
        />
      )}
      {step === 4 && (
        <SeatSelection
          movie={bookingData.movie!}
          mall={bookingData.mall!}
          schedule={bookingData.schedule!}
          onSeatsConfirm={handleSeatsSelect}
          onBack={goBack}
        />
      )}
      {step === 5 && (
        <CustomerInfo
          onSubmit={handleCustomerInfo}
          onBack={goBack}
        />
      )}
      {step === 6 && (
        <PaymentMethod
          onPaymentSelect={handlePaymentSelect}
          onBack={goBack}
        />
      )}
      {step === 7 && (
        <OrderSummary
          bookingData={bookingData}
          onConfirm={handleConfirmOrder}
          onBack={goBack}
        />
      )}
      {step === 8 && (
        <SuccessPage
          bookingData={bookingData}
          onBackToHome={handleBackToHome}
        />
      )}
    </div>
  );
}

