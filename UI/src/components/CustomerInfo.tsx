import { useState } from 'react';
import { ArrowLeft, User, Mail, Phone } from 'lucide-react';
import { CustomerData } from '../App';

interface CustomerInfoProps {
  onSubmit: (data: CustomerData) => void;
  onBack: () => void;
}

export function CustomerInfo({ onSubmit, onBack }: CustomerInfoProps) {
  const [formData, setFormData] = useState<CustomerData>({
    name: '',
    email: '',
    phone: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const isValid = formData.name && formData.email && formData.phone;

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
          <span className="text-white">Customer Information</span>
          <p className="text-gray-400 mt-2">Please enter your contact details</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-gray-400 text-sm mb-2">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-gray-900 border border-gray-800 text-white rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:border-red-500 transition-colors"
                placeholder="Enter your full name"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-gray-400 text-sm mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-gray-900 border border-gray-800 text-white rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:border-red-500 transition-colors"
                placeholder="your.email@example.com"
                required
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-gray-400 text-sm mb-2">
              Phone Number
            </label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="tel"
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-gray-900 border border-gray-800 text-white rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:border-red-500 transition-colors"
                placeholder="+62 812 3456 7890"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={!isValid}
            className="w-full bg-red-500 hover:bg-red-600 disabled:bg-gray-800 disabled:text-gray-600 text-white py-4 rounded-lg transition-colors"
          >
            Continue to Payment
          </button>
        </form>
      </div>
    </div>
  );
}
