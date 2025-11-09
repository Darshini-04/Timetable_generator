import mongoose from 'mongoose';

const globalParamsSchema = new mongoose.Schema({
  // General Settings
  daysPerWeek: {
    type: Number,
    default: 6,
    min: 5,
    max: 6
  },
  periodsPerDay: {
    type: Number,
    default: 8,
    min: 6,
    max: 10
  },
  hasZeroPeriod: {
    type: Boolean,
    default: true
  },
  workingDays: [{
    type: String,
    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    default: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  }],
  
  // Faculty Default Constraints
  defaultMaxWindowsPerWeek: {
    type: Number,
    default: 5
  },
  defaultMaxConsecutivePeriods: {
    type: Number,
    default: 4
  },
  defaultMaxLessonsPerDay: {
    type: Number,
    default: 6
  },
  defaultMinLessonsPerDay: {
    type: Number,
    default: 1
  },
  defaultMaxWorkingDaysPerWeek: {
    type: Number,
    default: 6
  },
  
  // Class Default Constraints
  defaultMaxLessonsPerDayForClass: {
    type: Number,
    default: 8
  },
  
  // Lesson Distribution Settings
  distributeEqually: {
    type: Boolean,
    default: true
  },
  avoidConsecutiveDaysForTwiceWeekly: {
    type: Boolean,
    default: true
  },
  avoidGroupLessonsConsecutive: {
    type: Boolean,
    default: true
  },
  
  // Break Times
  breakPeriods: [{
    type: Number,
    min: 0,
    max: 10
  }],
  lunchPeriod: {
    type: Number,
    default: 4
  },
  
  // Fixed Lessons
  fixedLessons: [{
    name: String,
    type: {
      type: String,
      enum: ['ECE', 'CCA', 'Sports', 'Library', 'SL', 'Other']
    },
    classes: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Class'
    }],
    day: String,
    period: Number
  }],
  
  // Generation Settings
  maxGenerationAttempts: {
    type: Number,
    default: 100
  },
  allowQuestionMarks: {
    type: Boolean,
    default: true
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

globalParamsSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model('GlobalParams', globalParamsSchema);
