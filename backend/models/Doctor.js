import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    specialization: {
      type: String,
      required: [true, 'Please provide specialization'],
      enum: [
        'Cardiology',
        'Dermatology',
        'Orthopedics',
        'Pediatrics',
        'Neurology',
        'Surgery',
        'General Medicine',
        'Psychiatry'
      ]
    },
    licenseNumber: {
      type: String,
      required: false,
      unique: true,
      default: null
    },
    experience: {
      type: Number,
      required: [true, 'Please provide years of experience'],
      min: 0
    },
    bio: {
      type: String,
      maxlength: 500
    },
    consultationFee: {
      type: Number,
      required: [true, 'Please provide consultation fee'],
      min: 0
    },
    availableSlots: {
      type: [String],
      default: [
        '09:00-09:30',
        '09:30-10:00',
        '10:00-10:30',
        '10:30-11:00',
        '11:00-11:30',
        '11:30-12:00',
        '14:00-14:30',
        '14:30-15:00',
        '15:00-15:30',
        '15:30-16:00',
        '16:00-16:30',
        '16:30-17:00'
      ]
    },
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    totalReviews: {
      type: Number,
      default: 0
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

export default mongoose.model('Doctor', doctorSchema);
