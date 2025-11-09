import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { lessonAPI } from '../api/timetableApi';
import toast from 'react-hot-toast';

export default function Lessons() {
  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    loadLessons();
  }, []);

  const loadLessons = async () => {
    try {
      const response = await lessonAPI.getAll();
      setLessons(response.data);
    } catch (error) {
      toast.error('Failed to load lessons');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Lessons</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700">
          <Plus className="w-5 h-5" />
          Add Lesson
        </button>
      </div>
      <div className="bg-white rounded-lg shadow-md p-8">
        <p className="text-gray-600">Lesson cards - Course, Class, Faculty, Lectures per week, Duration, Classroom type</p>
        <p className="text-sm text-gray-500 mt-2">Total lessons: {lessons.length}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {lessons.map((lesson) => (
            <div key={lesson._id} className="border-2 border-gray-200 rounded-lg p-4 hover:shadow-md">
              <h3 className="font-semibold">{lesson.course?.title}</h3>
              <p className="text-sm text-gray-600">{lesson.class?.name}</p>
              <p className="text-sm text-gray-600">{lesson.faculty?.firstName} {lesson.faculty?.lastName}</p>
              <p className="text-xs text-gray-500 mt-2">{lesson.lecturesPerWeek}x per week</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
