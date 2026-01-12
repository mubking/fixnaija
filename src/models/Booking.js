import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  // Customer Info
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  customerPhone: { type: String, required: true },
  
  // Provider Info
  providerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Provider', required: true },
  providerName: { type: String, required: true },
  providerCategory: { type: String, required: true },
  
  // Service Details
  serviceType: { type: String, required: true },
  serviceDate: { type: Date, required: true },
  serviceTime: { type: String, required: true },
  description: String,
  address: { type: String, required: true },
  urgency: { type: String, enum: ['normal', 'urgent', 'emergency'], default: 'normal' },
  
  // Pricing
  estimatedCost: { type: Number, required: true },
  finalCost: Number,
  
  // Status
  status: { 
    type: String, 
    enum: ['pending', 'confirmed', 'in-progress', 'completed', 'cancelled'], 
    default: 'pending' 
  },
  
  // Timestamps
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  
  // Payment
  paymentStatus: { 
    type: String, 
    enum: ['pending', 'paid', 'refunded'], 
    default: 'pending' 
  },
  paymentMethod: String,
  
  // Reviews
  customerRating: Number,
  customerReview: String,
  providerRating: Number,
  providerReview: String
});

export default mongoose.models.Booking || mongoose.model('Booking', bookingSchema);