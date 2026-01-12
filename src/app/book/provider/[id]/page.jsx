'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function BookServicePage({ params }) {
  const router = useRouter();
  const [provider, setProvider] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [bookingData, setBookingData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    serviceDate: '',
    serviceTime: '',
    serviceType: '',
    description: '',
    address: '',
    urgency: 'normal' // normal, urgent, emergency
  });

  useEffect(() => {
    fetchProvider();
  }, [params.providerId]);

  const fetchProvider = async () => {
    try {
      const response = await fetch(`/api/providers/${params.providerId}`);
      const data = await response.json();
      if (data.success) {
        setProvider(data.data);
      }
    } catch (error) {
      console.error('Error fetching provider:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBooking(true);

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...bookingData,
          providerId: params.providerId,
          providerName: provider.name,
          providerCategory: provider.category,
          estimatedCost: calculateEstimatedCost()
        }),
      });

      const result = await response.json();

      if (result.success) {
        alert('Booking request submitted successfully! The provider will contact you soon.');
        router.push(`/booking-confirmation/${result.data._id}`);
      } else {
        alert('Error submitting booking. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error submitting booking. Please try again.');
    } finally {
      setBooking(false);
    }
  };

  const calculateEstimatedCost = () => {
    if (!provider.pricing) return 0;
    
    let baseCost = provider.pricing.amount || 0;
    
    // Add urgency multiplier
    if (bookingData.urgency === 'urgent') baseCost *= 1.5;
    if (bookingData.urgency === 'emergency') baseCost *= 2;
    
    return baseCost;
  };

  const getAvailableTimes = () => {
    const times = [];
    for (let hour = 8; hour <= 18; hour++) {
      times.push(`${hour.toString().padStart(2, '0')}:00`);
      times.push(`${hour.toString().padStart(2, '0')}:30`);
    }
    return times;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!provider) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Provider Not Found</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Provider Header */}
          <div className="bg-green-600 text-white p-6">
            <div className="flex items-center">
              <img 
                src={provider.profileImage || '/default-avatar.png'} 
                alt={provider.name}
                className="w-16 h-16 rounded-full object-cover mr-4"
              />
              <div>
                <h1 className="text-2xl font-bold">{provider.name}</h1>
                <p className="text-green-100">{provider.category} • {provider.location}</p>
                <div className="flex items-center mt-1">
                  <span className="text-yellow-300">★</span>
                  <span className="ml-1">{provider.rating || 0}/5</span>
                  <span className="ml-2">({provider.reviews?.length || 0} reviews)</span>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Book This Service</h2>

            {/* Customer Information */}
            <div className="mb-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Your Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    name="customerName"
                    value={bookingData.customerName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                  <input
                    type="email"
                    name="customerEmail"
                    value={bookingData.customerEmail}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    name="customerPhone"
                    value={bookingData.customerPhone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Service Urgency</label>
                  <select
                    name="urgency"
                    value={bookingData.urgency}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="normal">Normal (No extra charge)</option>
                    <option value="urgent">Urgent (+50% fee)</option>
                    <option value="emergency">Emergency (+100% fee)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Service Details */}
            <div className="mb-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Service Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date *</label>
                  <input
                    type="date"
                    name="serviceDate"
                    value={bookingData.serviceDate}
                    onChange={handleInputChange}
                    min={new Date().toISOString().split('T'),[object Object],}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Time *</label>
                  <select
                    name="serviceTime"
                    value={bookingData.serviceTime}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Select time</option>
                    {getAvailableTimes().map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Service Type *</label>
                <select
                  name="serviceType"
                  value={bookingData.serviceType}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="">Select service type</option>
                  {provider.services?.map((service, index) => (
                    <option key={index} value={service}>{service}</option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Service Address *</label>
                <textarea
                  name="address"
                  value={bookingData.address}
                  onChange={handleInputChange}
                  rows={2}
                  required
                  placeholder="Enter the full address where service is needed"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description of Work Needed</label>
                <textarea
                  name="description"
                  value={bookingData.description}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Describe the specific work you need done..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>

            {/* Cost Estimate */}
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Cost Estimate</h3>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>Base Cost ({provider.pricing?.type}):</span>
                  <span>₦{provider.pricing?.amount || 0}</span>
                </div>
                {bookingData.urgency !== 'normal' && (
                  <div className="flex justify-between text-orange-600">
                    <span>{bookingData.urgency === 'urgent' ? 'Urgent' : 'Emergency'} Fee:</span>
                    <span>+{bookingData.urgency === 'urgent' ? '50' : '100'}%</span>
                  </div>
                )}
                <hr className="my-2" />
                <div className="flex justify-between font-semibold text-lg">
                  <span>Estimated Total:</span>
                  <span>₦{calculateEstimatedCost()}</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                *Final cost may vary based on actual work required. Provider will confirm before starting.
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={booking}
              className="w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            >
              {booking ? 'Submitting Booking...' : 'Book Service'}
            </button>

            <p className="text-sm text-gray-600 text-center mt-4">
              By booking, you agree to our terms of service. The provider will contact you to confirm details.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}