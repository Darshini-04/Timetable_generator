import mongoose from 'mongoose';

const timeAvailabilitySchema = new mongoose.Schema({
  day: {
    type: String,
    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    required: true
  },
  periods: [{
    type: Number,
    min: 0,
    max: 10
  }],
  available: {
    type: Boolean,
    default: true
  }
});

const classroomSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  abbreviation: {
    type: String,
    required: true,
    trim: true
  },
  color: {
    type: String,
    default: '#F59E0B'
  },
  type: {
    type: String,
    enum: ['homeroom', 'shared', 'subject', 'laboratory', 'other'],
    default: 'shared'
  },
  isHomeroom: {
    type: Boolean,
    default: false
  },
  isShared: {
    type: Boolean,
    default: true
  },
  requiresSupervision: {
    type: Boolean,
    default: false
  },
  capacity: {
    type: Number,
    default: 0
  },
  availability: [timeAvailabilitySchema],
  assignedClass: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Class'
  },
  specialFacilities: [{
    type: String
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

classroomSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model('Classroom', classroomSchema);
