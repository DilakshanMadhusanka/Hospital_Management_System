import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Patient',
      required: true
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
      required: true
    },
    appointmentDate: {
      type: Date,
      required: [true, 'Please provide appointment date']
    },
    timeSlot: {
      type: String,
      required: [true, 'Please provide time slot']
    },
    reason: {
      type: String,
      required: [true, 'Please provide reason for appointment'],
      maxlength: 500
    },
    status: {
      type: String,
      enum: ['scheduled', 'completed', 'cancelled', 'no-show'],
      default: 'scheduled'
    },
    notes: {
      type: String,
      default: ''
    },
    prescription: {
      type: String,
      default: ''
    },
    followUpDate: {
      type: Date,
      default: null
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// Ensure no duplicate appointments at same time
appointmentSchema.index(
  { doctorId: 1, appointmentDate: 1, timeSlot: 1 },
  { unique: true }
);

export default mongoose.model('Appointment', appointmentSchema);
