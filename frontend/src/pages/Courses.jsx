import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import { courseAPI } from '../api/timetableApi';
import toast from 'react-hot-toast';
import Modal from '../components/Modal';
import ColorPicker from '../components/ColorPicker';

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    abbreviation: '',
    color: '#3B82F6',
    forbiddenPeriods: [],
    timeConstraints: []
  });

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const response = await courseAPI.getAll();
      setCourses(response.data);
    } catch (error) {
      toast.error('Failed to load courses');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCourse) {
        await courseAPI.update(editingCourse._id, formData);
        toast.success('Course updated successfully');
      } else {
        await courseAPI.create(formData);
        toast.success('Course created successfully');
      }
      setShowModal(false);
      resetForm();
      loadCourses();
    } catch (error) {
      toast.error('Failed to save course');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        await courseAPI.delete(id);
        toast.success('Course deleted successfully');
        loadCourses();
      } catch (error) {
        toast.error('Failed to delete course');
      }
    }
  };

  const handleEdit = (course) => {
    setEditingCourse(course);
    setFormData({
      title: course.title,
      abbreviation: course.abbreviation,
      color: course.color,
      forbiddenPeriods: course.forbiddenPeriods || [],
      timeConstraints: course.timeConstraints || []
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      abbreviation: '',
      color: '#3B82F6',
      forbiddenPeriods: [],
      timeConstraints: []
    });
    setEditingCourse(null);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Courses</h1>
        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Plus className="w-5 h-5" />
          Add Course
        </button>
      </div>

      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : courses.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <p className="text-gray-500">No courses found. Add your first course!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((course) => (
            <div
              key={course._id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className="w-4 h-4 rounded"
                      style={{ backgroundColor: course.color }}
                    />
                    <h3 className="text-lg font-semibold">{course.title}</h3>
                  </div>
                  <p className="text-gray-600">Code: {course.abbreviation}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(course)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(course._id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {course.forbiddenPeriods?.length > 0 && (
                <div className="text-sm text-gray-600">
                  <span className="font-medium">Forbidden Periods: </span>
                  {course.forbiddenPeriods.join(', ')}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Modal for Add/Edit */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editingCourse ? 'Edit Course' : 'Add Course'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Course Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., Mathematics"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Abbreviation *
            </label>
            <input
              type="text"
              required
              value={formData.abbreviation}
              onChange={(e) => setFormData({ ...formData, abbreviation: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., MATH"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Color
            </label>
            <ColorPicker
              color={formData.color}
              onChange={(color) => setFormData({ ...formData, color })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Forbidden Periods (comma-separated)
            </label>
            <input
              type="text"
              value={formData.forbiddenPeriods.join(', ')}
              onChange={(e) => setFormData({
                ...formData,
                forbiddenPeriods: e.target.value.split(',').map(p => parseInt(p.trim())).filter(p => !isNaN(p))
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., 5, 6"
            />
            <p className="text-xs text-gray-500 mt-1">
              Periods when this course cannot be taught
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              {editingCourse ? 'Update' : 'Create'}
            </button>
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
