import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Users } from 'lucide-react';
import { classAPI } from '../api/timetableApi';
import toast from 'react-hot-toast';
import Modal from '../components/Modal';
import ColorPicker from '../components/ColorPicker';

export default function Classes() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingClass, setEditingClass] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    abbreviation: '',
    numberOfStudents: 0,
    groups: [],
    color: '#10B981',
    isWeakClass: false,
    allowZeroPeriod: true,
    allowLastPeriod: true,
    forbiddenPeriods: []
  });

  useEffect(() => {
    loadClasses();
  }, []);

  const loadClasses = async () => {
    try {
      const response = await classAPI.getAll();
      setClasses(response.data);
    } catch (error) {
      toast.error('Failed to load classes');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingClass) {
        await classAPI.update(editingClass._id, formData);
        toast.success('Class updated successfully');
      } else {
        await classAPI.create(formData);
        toast.success('Class created successfully');
      }
      setShowModal(false);
      resetForm();
      loadClasses();
    } catch (error) {
      toast.error('Failed to save class');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this class?')) {
      try {
        await classAPI.delete(id);
        toast.success('Class deleted successfully');
        loadClasses();
      } catch (error) {
        toast.error('Failed to delete class');
      }
    }
  };

  const handleEdit = (classData) => {
    setEditingClass(classData);
    setFormData({
      name: classData.name,
      abbreviation: classData.abbreviation,
      numberOfStudents: classData.numberOfStudents,
      groups: classData.groups || [],
      color: classData.color,
      isWeakClass: classData.isWeakClass || false,
      allowZeroPeriod: classData.allowZeroPeriod !== false,
      allowLastPeriod: classData.allowLastPeriod !== false,
      forbiddenPeriods: classData.forbiddenPeriods || []
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      abbreviation: '',
      numberOfStudents: 0,
      groups: [],
      color: '#10B981',
      isWeakClass: false,
      allowZeroPeriod: true,
      allowLastPeriod: true,
      forbiddenPeriods: []
    });
    setEditingClass(null);
  };

  const addGroup = () => {
    const groupName = prompt('Enter group name:');
    if (groupName) {
      setFormData({
        ...formData,
        groups: [...formData.groups, { name: groupName, numberOfStudents: 0 }]
      });
    }
  };

  const removeGroup = (index) => {
    setFormData({
      ...formData,
      groups: formData.groups.filter((_, i) => i !== index)
    });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Classes</h1>
        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          <Plus className="w-5 h-5" />
          Add Class
        </button>
      </div>

      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : classes.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <p className="text-gray-500">No classes found. Add your first class!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {classes.map((classData) => (
            <div
              key={classData._id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className="w-4 h-4 rounded"
                      style={{ backgroundColor: classData.color }}
                    />
                    <h3 className="text-lg font-semibold">{classData.name}</h3>
                  </div>
                  <p className="text-gray-600">{classData.abbreviation}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
                    <Users className="w-4 h-4" />
                    <span>{classData.numberOfStudents} students</span>
                  </div>
                  {classData.groups?.length > 0 && (
                    <p className="text-sm text-gray-600 mt-1">
                      {classData.groups.length} group(s)
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(classData)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(classData._id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {classData.isWeakClass && (
                <span className="inline-block px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded">
                  Weak Class
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editingClass ? 'Edit Class' : 'Add Class'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Class Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="e.g., Grade 10A"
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
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="e.g., 10A"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Number of Students
            </label>
            <input
              type="number"
              value={formData.numberOfStudents}
              onChange={(e) => setFormData({ ...formData, numberOfStudents: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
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
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Groups/Batches
              </label>
              <button
                type="button"
                onClick={addGroup}
                className="text-sm text-green-600 hover:text-green-700"
              >
                + Add Group
              </button>
            </div>
            {formData.groups.map((group, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={group.name}
                  readOnly
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                />
                <button
                  type="button"
                  onClick={() => removeGroup(index)}
                  className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.isWeakClass}
                onChange={(e) => setFormData({ ...formData, isWeakClass: e.target.checked })}
                className="w-4 h-4 text-green-600 rounded"
              />
              <span className="text-sm text-gray-700">Weak Class</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.allowZeroPeriod}
                onChange={(e) => setFormData({ ...formData, allowZeroPeriod: e.target.checked })}
                className="w-4 h-4 text-green-600 rounded"
              />
              <span className="text-sm text-gray-700">Allow Zero Period</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.allowLastPeriod}
                onChange={(e) => setFormData({ ...formData, allowLastPeriod: e.target.checked })}
                className="w-4 h-4 text-green-600 rounded"
              />
              <span className="text-sm text-gray-700">Allow Last Period</span>
            </label>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              {editingClass ? 'Update' : 'Create'}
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
