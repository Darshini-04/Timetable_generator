import mongoose from 'mongoose';

const slotSchema = new mongoose.Schema({
  day: {
    type: String,
    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    required: true
  },
  period: {
    type: Number,
    required: true,
    min: 0,
    max: 10
  },
  lesson: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lesson'
  },
  classroom: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Classroom'
  },
  faculty: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Faculty'
  },
  class: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Class'
  },
  groups: [{
    type: String
  }],
  isFixed: {
    type: Boolean,
    default: false
  },
  fixedType: {
    type: String,
    enum: ['ECE', 'CCA', 'Sports', 'Library', 'SL', 'Other'],
    default: null
  }
});

const constraintViolationSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  severity: {
    type: String,
    enum: ['error', 'warning', 'info'],
    default: 'warning'
  },
  affectedSlots: [{
    day: String,
    period: Number
  }]
});

const timetableSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  academicYear: {
    type: String,
    required: true
  },
  semester: {
    type: String,
    enum: ['Odd', 'Even', 'Summer'],
    required: true
  },
  slots: [slotSchema],
  pendingLessons: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lesson'
  }],
  constraintViolations: [constraintViolationSchema],
  isActive: {
    type: Boolean,
    default: false
  },
  isGenerated: {
    type: Boolean,
    default: false
  },
  generationScore: {
    type: Number,
    default: 0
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

timetableSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model('Timetable', timetableSchema);
