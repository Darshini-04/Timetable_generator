import { useState, useEffect } from 'react';
import { Calendar, AlertCircle } from 'lucide-react';
import { timetableAPI } from '../api/timetableApi';
import toast from 'react-hot-toast';

export default function Timetable() {
  const [timetable, setTimetable] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!confirm('Generate new timetable? This may take a few moments.')) return;
    
    setLoading(true);
    try {
      const response = await timetableAPI.generate({
        name: 'Timetable ' + new Date().toLocaleDateString(),
        academicYear: '2024-2025',
        semester: 'Odd',
        numberOfTimetables: 1
      });
      toast.success('Timetable generated successfully!');
      if (response.data[0]) {
        await timetableAPI.activate(response.data[0]._id);
        loadActiveTimetable();
      }
    } catch (error) {
      toast.error('Failed to generate timetable');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const loadActiveTimetable = async () => {
    try {
      const response = await timetableAPI.getActive();
      setTimetable(response.data);
    } catch (error) {
      console.log('No active timetable');
    }
  };

  useEffect(() => {
    loadActiveTimetable();
  }, []);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const periods = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Timetable</h1>
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-gray-400"
        >
          <Calendar className="w-5 h-5" />
          {loading ? 'Generating...' : 'Generate New'}
        </button>
      </div>

      {timetable ? (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="mb-4">
            <h2 className="text-xl font-semibold">{timetable.name}</h2>
            <p className="text-gray-600">{timetable.academicYear} - {timetable.semester}</p>
          </div>

          {timetable.pendingLessons?.length > 0 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div>
                <p className="font-medium text-yellow-800">
                  {timetable.pendingLessons.length} pending lesson(s)
                </p>
                <p className="text-sm text-yellow-700">
                  These lessons could not be automatically placed.
                </p>
              </div>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-4 py-2">Period</th>
                  {days.map(day => (
                    <th key={day} className="border border-gray-300 px-4 py-2">{day}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {periods.map(period => (
                  <tr key={period}>
                    <td className="border border-gray-300 px-4 py-2 font-semibold text-center">
                      {period}
                    </td>
                    {days.map(day => {
                      const slot = timetable.slots?.find(s => s.day === day && s.period === period);
                      return (
                        <td key={`${day}-${period}`} className="border border-gray-300 px-2 py-2">
                          {slot ? (
                            <div className="text-xs">
                              {slot.isFixed ? (
                                <div className="bg-gray-200 rounded p-1 text-center">
                                  {slot.fixedType}
                                </div>
                              ) : (
                                <div className="bg-blue-50 rounded p-1">
                                  <div className="font-semibold truncate">
                                    {slot.lesson?.course?.abbreviation || 'N/A'}
                                  </div>
                                  <div className="text-gray-600 truncate">
                                    {slot.lesson?.class?.abbreviation || 'N/A'}
                                  </div>
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="h-12"></div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            <p>Generation Score: {timetable.generationScore}/100</p>
            <p>Total Slots: {timetable.slots?.length || 0}</p>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-4">No active timetable</p>
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-gray-400"
          >
            {loading ? 'Generating...' : 'Generate Timetable'}
          </button>
        </div>
      )}
    </div>
  );
}
