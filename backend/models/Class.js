import mongoose from 'mongoose';

const groupSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  numberOfStudents: {
    type: Number,
    default: 0
  }
});

const timeConstraintSchema = new mongoose.Schema({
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
  allowed: {
    type: Boolean,
    default: true
  }
});

const classSchema = new mongoose.Schema({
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
  numberOfStudents: {
    type: Number,
    required: true,
    default: 0
  },
  groups: [groupSchema],
  timeConstraints: [timeConstraintSchema],
  forbiddenPeriods: [{
    type: Number,
    min: 0,
    max: 10
  }],
  isWeakClass: {
    type: Boolean,
    default: false
  },
  allowZeroPeriod: {
    type: Boolean,
    default: true
  },
  allowLastPeriod: {
    type: Boolean,
    default: true
  },
  color: {
    type: String,
    default: '#10B981'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

classSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model('Class', classSchema);
