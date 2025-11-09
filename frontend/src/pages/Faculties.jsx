import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { facultyAPI } from '../api/timetableApi';
import toast from 'react-hot-toast';

export default function Faculties() {
  const [faculties, setFaculties] = useState([]);

  useEffect(() => {
    loadFaculties();
  }, []);

  const loadFaculties = async () => {
    try {
      const response = await facultyAPI.getAll();
      setFaculties(response.data);
    } catch (error) {
      toast.error('Failed to load faculties');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Faculties</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
          <Plus className="w-5 h-5" />
          Add Faculty
        </button>
      </div>
      <div className="bg-white rounded-lg shadow-md p-8">
        <p className="text-gray-600">Faculty management - Add name, email, constraints, time off, etc.</p>
        <p className="text-sm text-gray-500 mt-2">Total faculties: {faculties.length}</p>
      </div>
    </div>
  );
}
