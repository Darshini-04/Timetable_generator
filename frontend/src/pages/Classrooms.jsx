import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { classroomAPI } from '../api/timetableApi';
import toast from 'react-hot-toast';

export default function Classrooms() {
  const [classrooms, setClassrooms] = useState([]);

  useEffect(() => {
    loadClassrooms();
  }, []);

  const loadClassrooms = async () => {
    try {
      const response = await classroomAPI.getAll();
      setClassrooms(response.data);
    } catch (error) {
      toast.error('Failed to load classrooms');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Classrooms</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700">
          <Plus className="w-5 h-5" />
          Add Classroom
        </button>
      </div>
      <div className="bg-white rounded-lg shadow-md p-8">
        <p className="text-gray-600">Classroom management - Similar to courses/classes</p>
        <p className="text-sm text-gray-500 mt-2">Total classrooms: {classrooms.length}</p>
      </div>
    </div>
  );
}
