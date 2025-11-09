import mongoose from 'mongoose';

const timeOffSchema = new mongoose.Schema({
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

const facultySchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  middleName: {
    type: String,
    trim: true,
    default: ''
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    trim: true
  },
  abbreviation: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  title: {
    type: String,
    trim: true
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    default: 'Other'
  },
  isClassTeacher: {
    type: Boolean,
    default: false
  },
  assignedClass: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Class'
  },
  color: {
    type: String,
    default: '#8B5CF6'
  },
  // Constraints
  maxWindowsPerWeek: {
    type: Number,
    default: null
  },
  maxWorkingDaysPerWeek: {
    type: Number,
    default: 6,
    min: 1,
    max: 6
  },
  maxConsecutivePeriods: {
    type: Number,
    default: null
  },
  maxLessonsPerDay: {
    type: Number,
    default: null
  },
  minLessonsPerDay: {
    type: Number,
    default: null
  },
  maxTheoryPeriodsPerWeek: {
    type: Number,
    default: null
  },
  maxPeriodsPerDay: {
    type: Number,
    default: null
  },
  isExternalFaculty: {
    type: Boolean,
    default: false
  },
  workingDays: [{
    type: String,
    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  }],
  timeOff: [timeOffSchema],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

facultySchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.middleName ? this.middleName + ' ' : ''}${this.lastName}`.trim();
});

facultySchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model('Faculty', facultySchema);
