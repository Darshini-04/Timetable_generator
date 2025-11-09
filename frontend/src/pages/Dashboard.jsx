import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Building2, GraduationCap, Calendar, AlertCircle } from 'lucide-react';
import { courseAPI, classAPI, classroomAPI, facultyAPI, lessonAPI, timetableAPI } from '../api/timetableApi';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const [stats, setStats] = useState({
    courses: 0,
    classes: 0,
    classrooms: 0,
    faculties: 0,
    lessons: 0,
    timetables: 0
  });
  const [activeTimetable, setActiveTimetable] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [courses, classes, classrooms, faculties, lessons, timetables] = await Promise.all([
        courseAPI.getAll(),
        classAPI.getAll(),
        classroomAPI.getAll(),
        facultyAPI.getAll(),
        lessonAPI.getAll(),
        timetableAPI.getAll()
      ]);

      setStats({
        courses: courses.data.length,
        classes: classes.data.length,
        classrooms: classrooms.data.length,
        faculties: faculties.data.length,
        lessons: lessons.data.length,
        timetables: timetables.data.length
      });

      const active = timetables.data.find(t => t.isActive);
      setActiveTimetable(active);
    } catch (error) {
      toast.error('Failed to load dashboard data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome to the Timetable Automation System</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Courses"
          value={stats.courses}
          icon={<BookOpen className="w-8 h-8" />}
          color="blue"
          link="/courses"
        />
        <StatCard
          title="Classes"
          value={stats.classes}
          icon={<Users className="w-8 h-8" />}
          color="green"
          link="/classes"
        />
        <StatCard
          title="Classrooms"
          value={stats.classrooms}
          icon={<Building2 className="w-8 h-8" />}
          color="yellow"
          link="/classrooms"
        />
        <StatCard
          title="Faculties"
          value={stats.faculties}
          icon={<GraduationCap className="w-8 h-8" />}
          color="purple"
          link="/faculties"
        />
        <StatCard
          title="Lessons"
          value={stats.lessons}
          icon={<BookOpen className="w-8 h-8" />}
          color="pink"
          link="/lessons"
        />
        <StatCard
          title="Timetables"
          value={stats.timetables}
          icon={<Calendar className="w-8 h-8" />}
          color="indigo"
          link="/timetable"
        />
      </div>

      {/* Active Timetable Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Calendar className="w-6 h-6" />
          Active Timetable
        </h2>
        {activeTimetable ? (
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-medium">{activeTimetable.name}</h3>
                <p className="text-gray-600">
                  {activeTimetable.academicYear} - {activeTimetable.semester} Semester
                </p>
              </div>
              <Link
                to="/timetable"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                View Timetable
              </Link>
            </div>
            {activeTimetable.pendingLessons?.length > 0 && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div>
                  <p className="font-medium text-yellow-800">
                    {activeTimetable.pendingLessons.length} lesson(s) could not be placed
                  </p>
                  <p className="text-sm text-yellow-700 mt-1">
                    These lessons need to be manually scheduled or constraints need to be adjusted.
                  </p>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">No active timetable</p>
            <Link
              to="/timetable"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 inline-block"
            >
              Generate Timetable
            </Link>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/courses"
            className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <BookOpen className="w-6 h-6 text-blue-600 mb-2" />
            <p className="font-medium">Add Course</p>
          </Link>
          <Link
            to="/classes"
            className="p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors"
          >
            <Users className="w-6 h-6 text-green-600 mb-2" />
            <p className="font-medium">Add Class</p>
          </Link>
          <Link
            to="/faculties"
            className="p-4 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors"
          >
            <GraduationCap className="w-6 h-6 text-purple-600 mb-2" />
            <p className="font-medium">Add Faculty</p>
          </Link>
          <Link
            to="/lessons"
            className="p-4 border-2 border-gray-200 rounded-lg hover:border-pink-500 hover:bg-pink-50 transition-colors"
          >
            <BookOpen className="w-6 h-6 text-pink-600 mb-2" />
            <p className="font-medium">Add Lesson</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color, link }) {
  const colorClasses = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    yellow: 'bg-yellow-500',
    purple: 'bg-purple-500',
    pink: 'bg-pink-500',
    indigo: 'bg-indigo-500'
  };

  return (
    <Link
      to={link}
      className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        <div className={`${colorClasses[color]} text-white p-3 rounded-lg`}>
          {icon}
        </div>
      </div>
    </Link>
  );
}
