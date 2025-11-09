import express from 'express';
import Timetable from '../models/Timetable.js';
import Lesson from '../models/Lesson.js';
import Class from '../models/Class.js';
import Faculty from '../models/Faculty.js';
import Classroom from '../models/Classroom.js';
import GlobalParams from '../models/GlobalParams.js';
import { generateTimetable, verifyTimetable } from '../utils/timetableGenerator.js';

const router = express.Router();

// Get all timetables
router.get('/', async (req, res) => {
  try {
    const timetables = await Timetable.find()
      .populate({
        path: 'slots.lesson',
        populate: [
          { path: 'course' },
          { path: 'class' },
          { path: 'faculty' }
        ]
      })
      .populate('slots.classroom')
      .populate('slots.faculty')
      .populate('slots.class')
      .populate('pendingLessons');
    res.json(timetables);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get active timetable
router.get('/active', async (req, res) => {
  try {
    const timetable = await Timetable.findOne({ isActive: true })
      .populate({
        path: 'slots.lesson',
        populate: [
          { path: 'course' },
          { path: 'class' },
          { path: 'faculty' }
        ]
      })
      .populate('slots.classroom')
      .populate('slots.faculty')
      .populate('slots.class')
      .populate('pendingLessons');
    if (!timetable) {
      return res.status(404).json({ message: 'No active timetable found' });
    }
    res.json(timetable);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get timetable by class
router.get('/class/:classId', async (req, res) => {
  try {
    const timetable = await Timetable.findOne({ isActive: true });
    if (!timetable) {
      return res.status(404).json({ message: 'No active timetable found' });
    }
    
    const classSlots = timetable.slots.filter(slot => 
      slot.class && slot.class.toString() === req.params.classId
    );
    
    res.json({ ...timetable.toObject(), slots: classSlots });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get timetable by faculty
router.get('/faculty/:facultyId', async (req, res) => {
  try {
    const timetable = await Timetable.findOne({ isActive: true })
      .populate({
        path: 'slots.lesson',
        populate: [
          { path: 'course' },
          { path: 'class' },
          { path: 'faculty' }
        ]
      })
      .populate('slots.classroom')
      .populate('slots.class');
    
    if (!timetable) {
      return res.status(404).json({ message: 'No active timetable found' });
    }
    
    const facultySlots = timetable.slots.filter(slot => 
      slot.faculty && slot.faculty.toString() === req.params.facultyId
    );
    
    res.json({ ...timetable.toObject(), slots: facultySlots });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single timetable
router.get('/:id', async (req, res) => {
  try {
    const timetable = await Timetable.findById(req.params.id)
      .populate({
        path: 'slots.lesson',
        populate: [
          { path: 'course' },
          { path: 'class' },
          { path: 'faculty' }
        ]
      })
      .populate('slots.classroom')
      .populate('slots.faculty')
      .populate('slots.class')
      .populate('pendingLessons');
    if (!timetable) {
      return res.status(404).json({ message: 'Timetable not found' });
    }
    res.json(timetable);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create timetable
router.post('/', async (req, res) => {
  const timetable = new Timetable(req.body);
  try {
    const newTimetable = await timetable.save();
    res.status(201).json(newTimetable);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Generate new timetable
router.post('/generate', async (req, res) => {
  try {
    const { name, academicYear, semester, numberOfTimetables = 1 } = req.body;
    
    const lessons = await Lesson.find()
      .populate('course')
      .populate('class')
      .populate('faculty')
      .populate('sharedFaculty')
      .populate('preferredClassroom')
      .populate('permittedClassrooms');
    
    const classes = await Class.find();
    const faculties = await Faculty.find();
    const classrooms = await Classroom.find();
    const globalParams = await GlobalParams.findOne();
    
    const generatedTimetables = [];
    
    for (let i = 0; i < numberOfTimetables; i++) {
      const result = await generateTimetable(
        lessons,
        classes,
        faculties,
        classrooms,
        globalParams
      );
      
      const timetable = new Timetable({
        name: numberOfTimetables > 1 ? `${name} (Option ${i + 1})` : name,
        academicYear,
        semester,
        slots: result.slots,
        pendingLessons: result.pendingLessons,
        constraintViolations: result.constraintViolations,
        isGenerated: true,
        generationScore: result.score,
        isActive: false
      });
      
      await timetable.save();
      generatedTimetables.push(timetable);
    }
    
    res.status(201).json(generatedTimetables);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Verify timetable
router.post('/:id/verify', async (req, res) => {
  try {
    const timetable = await Timetable.findById(req.params.id)
      .populate({
        path: 'slots.lesson',
        populate: [
          { path: 'course' },
          { path: 'class' },
          { path: 'faculty' }
        ]
      })
      .populate('slots.classroom')
      .populate('slots.faculty')
      .populate('slots.class');
    
    if (!timetable) {
      return res.status(404).json({ message: 'Timetable not found' });
    }
    
    const globalParams = await GlobalParams.findOne();
    const violations = await verifyTimetable(timetable, globalParams);
    
    timetable.constraintViolations = violations;
    await timetable.save();
    
    res.json({ violations, isValid: violations.length === 0 });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Set timetable as active
router.put('/:id/activate', async (req, res) => {
  try {
    // Deactivate all timetables
    await Timetable.updateMany({}, { isActive: false });
    
    // Activate the selected one
    const timetable = await Timetable.findByIdAndUpdate(
      req.params.id,
      { isActive: true },
      { new: true }
    );
    
    if (!timetable) {
      return res.status(404).json({ message: 'Timetable not found' });
    }
    
    res.json(timetable);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update timetable (manual edit)
router.put('/:id', async (req, res) => {
  try {
    const timetable = await Timetable.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate({
        path: 'slots.lesson',
        populate: [
          { path: 'course' },
          { path: 'class' },
          { path: 'faculty' }
        ]
      })
      .populate('slots.classroom')
      .populate('slots.faculty')
      .populate('slots.class')
      .populate('pendingLessons');
    
    if (!timetable) {
      return res.status(404).json({ message: 'Timetable not found' });
    }
    res.json(timetable);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete timetable
router.delete('/:id', async (req, res) => {
  try {
    const timetable = await Timetable.findByIdAndDelete(req.params.id);
    if (!timetable) {
      return res.status(404).json({ message: 'Timetable not found' });
    }
    res.json({ message: 'Timetable deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
