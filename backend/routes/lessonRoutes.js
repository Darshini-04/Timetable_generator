import express from 'express';
import Lesson from '../models/Lesson.js';

const router = express.Router();

// Get all lessons
router.get('/', async (req, res) => {
  try {
    const lessons = await Lesson.find()
      .populate('course')
      .populate('class')
      .populate('faculty')
      .populate('sharedFaculty')
      .populate('preferredClassroom')
      .populate('permittedClassrooms')
      .populate('cannotFollowLessons');
    res.json(lessons);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get lessons by faculty
router.get('/faculty/:facultyId', async (req, res) => {
  try {
    const lessons = await Lesson.find({ faculty: req.params.facultyId })
      .populate('course')
      .populate('class')
      .populate('faculty')
      .populate('sharedFaculty')
      .populate('preferredClassroom')
      .populate('permittedClassrooms');
    res.json(lessons);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get lessons by class
router.get('/class/:classId', async (req, res) => {
  try {
    const lessons = await Lesson.find({ class: req.params.classId })
      .populate('course')
      .populate('class')
      .populate('faculty')
      .populate('sharedFaculty')
      .populate('preferredClassroom')
      .populate('permittedClassrooms');
    res.json(lessons);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single lesson
router.get('/:id', async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id)
      .populate('course')
      .populate('class')
      .populate('faculty')
      .populate('sharedFaculty')
      .populate('preferredClassroom')
      .populate('permittedClassrooms')
      .populate('cannotFollowLessons');
    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' });
    }
    res.json(lesson);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create lesson
router.post('/', async (req, res) => {
  const lesson = new Lesson(req.body);
  try {
    const newLesson = await lesson.save();
    const populatedLesson = await Lesson.findById(newLesson._id)
      .populate('course')
      .populate('class')
      .populate('faculty')
      .populate('sharedFaculty')
      .populate('preferredClassroom')
      .populate('permittedClassrooms');
    res.status(201).json(populatedLesson);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update lesson
router.put('/:id', async (req, res) => {
  try {
    const lesson = await Lesson.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('course')
      .populate('class')
      .populate('faculty')
      .populate('sharedFaculty')
      .populate('preferredClassroom')
      .populate('permittedClassrooms');
    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' });
    }
    res.json(lesson);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete lesson
router.delete('/:id', async (req, res) => {
  try {
    const lesson = await Lesson.findByIdAndDelete(req.params.id);
    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' });
    }
    res.json({ message: 'Lesson deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
