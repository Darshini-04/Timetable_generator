import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema({
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  class: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Class',
    required: true
  },
  groups: [{
    type: String
  }],
  faculty: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Faculty',
    required: true
  },
  sharedFaculty: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Faculty'
  }],
  lecturesPerWeek: {
    type: Number,
    required: true,
    min: 1,
    max: 10
  },
  duration: {
    type: Number,
    enum: [1, 2, 3],
    default: 1,
    required: true
  },
  isMultiweek: {
    type: Boolean,
    default: false
  },
  classroomType: {
    type: String,
    enum: ['homeroom', 'teacherClassroom', 'sharedClassroom', 'subjectClassroom', 'laboratory', 'anyPermitted'],
    default: 'homeroom'
  },
  preferredClassroom: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Classroom'
  },
  permittedClassrooms: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Classroom'
  }],
  cannotFollowLessons: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lesson'
  }],
  isForWeakStudents: {
    type: Boolean,
    default: false
  },
  preferredPeriods: [{
    type: String,
    enum: ['zero', 'last', 'morning', 'afternoon', 'any']
  }],
  color: {
    type: String,
    default: null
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

lessonSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model('Lesson', lessonSchema);
