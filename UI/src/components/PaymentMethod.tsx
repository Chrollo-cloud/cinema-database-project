import { useState } from 'react';
import { ArrowLeft, Wallet, Building2 } from 'lucide-react';

interface PaymentMethodProps {
  onPaymentSelect: (method: string) => void;
  onBack: () => void;
}

const paymentMethods = [
  {
    id: 'ovo',
    name: 'OVO',
    description: 'Pay with OVO e-wallet',
    icon: Wallet,
  },
  {
    id: 'gopay',
    name: 'GoPay',
    description: 'Pay with GoPay e-wallet',
    icon: Wallet,
  },
  {
    id: 'dana',
    name: 'DANA',
    description: 'Pay with DANA e-wallet',
    icon: Wallet,
  },
  {
    id: 'transfer',
    name: 'Bank Transfer',
    description: 'Transfer to bank account',
    icon: Building2,
  },
];

export function PaymentMethod({ onPaymentSelect, onBack }: PaymentMethodProps) {
  const [selectedMethod, setSelectedMethod] = useState('');

  const handleContinue = () => {
    if (selectedMethod) {
      onPaymentSelect(selectedMethod);
    }
  };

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
          <span className="text-white">Payment Method</span>
          <p className="text-gray-400 mt-2">Choose your preferred payment option</p>
        </div>

        <div className="space-y-4 mb-8">
          {paymentMethods.map((method) => {
            const Icon = method.icon;
            return (
              <button
                key={method.id}
                onClick={() => setSelectedMethod(method.id)}
                className={`w-full bg-gray-900 border rounded-lg p-6 flex items-center gap-4 transition-all ${
                  selectedMethod === method.id
                    ? 'border-red-500 bg-red-500/5'
                    : 'border-gray-800 hover:border-gray-700'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    selectedMethod === method.id
                      ? 'bg-red-500/20'
                      : 'bg-gray-800'
                  }`}
                >
                  <Icon
                    className={`w-6 h-6 ${
                      selectedMethod === method.id ? 'text-red-500' : 'text-gray-400'
                    }`}
                  />
                </div>
                <div className="flex-1 text-left">
                  <span
                    className={`${
                      selectedMethod === method.id ? 'text-red-500' : 'text-white'
                    } transition-colors`}
                  >
                    {method.name}
                  </span>
                  <p className="text-gray-400 text-sm mt-1">{method.description}</p>
                </div>
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedMethod === method.id
                      ? 'border-red-500'
                      : 'border-gray-700'
                  }`}
                >
                  {selectedMethod === method.id && (
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <button
          onClick={handleContinue}
          disabled={!selectedMethod}
          className="w-full bg-red-500 hover:bg-red-600 disabled:bg-gray-800 disabled:text-gray-600 text-white py-4 rounded-lg transition-colors"
        >
          Continue to Summary
        </button>
      </div>
    </div>
  );
}