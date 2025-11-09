import { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import { globalParamsAPI } from '../api/timetableApi';
import toast from 'react-hot-toast';

export default function GlobalSettings() {
  const [params, setParams] = useState({
    daysPerWeek: 6,
    periodsPerDay: 8,
    hasZeroPeriod: true,
    defaultMaxWindowsPerWeek: 5,
    defaultMaxConsecutivePeriods: 4,
    defaultMaxLessonsPerDay: 6,
    distributeEqually: true,
    avoidConsecutiveDaysForTwiceWeekly: true
  });

  useEffect(() => {
    loadParams();
  }, []);

  const loadParams = async () => {
    try {
      const response = await globalParamsAPI.get();
      setParams(response.data);
    } catch (error) {
      console.log('Using default params');
    }
  };

  const handleSave = async () => {
    try {
      await globalParamsAPI.update(params);
      toast.success('Settings saved successfully');
    } catch (error) {
      toast.error('Failed to save settings');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Global Settings</h1>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Save className="w-5 h-5" />
          Save Settings
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
        <div>
          <h2 className="text-lg font-semibold mb-4">General Settings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Days per Week
              </label>
              <input
                type="number"
                value={params.daysPerWeek}
                onChange={(e) => setParams({ ...params, daysPerWeek: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                min="5"
                max="6"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Periods per Day
              </label>
              <input
                type="number"
                value={params.periodsPerDay}
                onChange={(e) => setParams({ ...params, periodsPerDay: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                min="6"
                max="10"
              />
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-4">Faculty Default Constraints</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Max Windows per Week
              </label>
              <input
                type="number"
                value={params.defaultMaxWindowsPerWeek}
                onChange={(e) => setParams({ ...params, defaultMaxWindowsPerWeek: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Max Consecutive Periods
              </label>
              <input
                type="number"
                value={params.defaultMaxConsecutivePeriods}
                onChange={(e) => setParams({ ...params, defaultMaxConsecutivePeriods: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Max Lessons per Day
              </label>
              <input
                type="number"
                value={params.defaultMaxLessonsPerDay}
                onChange={(e) => setParams({ ...params, defaultMaxLessonsPerDay: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-4">Generation Preferences</h2>
          <div className="space-y-2">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={params.hasZeroPeriod}
                onChange={(e) => setParams({ ...params, hasZeroPeriod: e.target.checked })}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <span className="text-sm text-gray-700">Has Zero Period</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={params.distributeEqually}
                onChange={(e) => setParams({ ...params, distributeEqually: e.target.checked })}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <span className="text-sm text-gray-700">Distribute Lessons Equally</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={params.avoidConsecutiveDaysForTwiceWeekly}
                onChange={(e) => setParams({ ...params, avoidConsecutiveDaysForTwiceWeekly: e.target.checked })}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <span className="text-sm text-gray-700">Avoid Consecutive Days for Twice Weekly Courses</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
