import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';

// Import routes
import courseRoutes from './routes/courseRoutes.js';
import classRoutes from './routes/classRoutes.js';
import classroomRoutes from './routes/classroomRoutes.js';
import facultyRoutes from './routes/facultyRoutes.js';
import lessonRoutes from './routes/lessonRoutes.js';
import timetableRoutes from './routes/timetableRoutes.js';
import globalParamsRoutes from './routes/globalParamsRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Database connection
console.log('Attempting to connect to MongoDB...');
console.log('MongoDB URI:', process.env.MONGODB_URI ? 'URI is set' : 'URI is NOT set');

mongoose.connect(process.env.MONGODB_URI)
.then(() => {
  console.log('✅ MongoDB connected successfully');
  console.log('Database name:', mongoose.connection.name);
})
.catch((err) => {
  console.error('❌ MongoDB connection error:', err.message);
  console.error('Full error:', err);
});

// Routes
app.use('/api/courses', courseRoutes);
app.use('/api/classes', classRoutes);
app.use('/api/classrooms', classroomRoutes);
app.use('/api/faculties', facultyRoutes);
app.use('/api/lessons', lessonRoutes);
app.use('/api/timetable', timetableRoutes);
app.use('/api/global-params', globalParamsRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Timetable Automation API is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    message: 'Something went wrong!', 
    error: process.env.NODE_ENV === 'development' ? err.message : undefined 
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
