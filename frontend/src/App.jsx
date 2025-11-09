import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Calendar, Users, Building2, GraduationCap, BookOpen, Settings, Clock } from 'lucide-react';

// Import pages
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import Classes from './pages/Classes';
import Classrooms from './pages/Classrooms';
import Faculties from './pages/Faculties';
import Lessons from './pages/Lessons';
import Timetable from './pages/Timetable';
import GlobalSettings from './pages/GlobalSettings';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Toaster position="top-right" />
        
        {/* Sidebar */}
        <div className="fixed inset-y-0 left-0 w-64 bg-blue-900 text-white">
          <div className="p-6">
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Calendar className="w-8 h-8" />
              Timetable Pro
            </h1>
            <p className="text-blue-200 text-sm mt-1">Automation System</p>
          </div>
          
          <nav className="mt-6">
            <NavLink to="/" icon={<Clock />} label="Dashboard" />
            <NavLink to="/courses" icon={<BookOpen />} label="Courses" />
            <NavLink to="/classes" icon={<Users />} label="Classes" />
            <NavLink to="/classrooms" icon={<Building2 />} label="Classrooms" />
            <NavLink to="/faculties" icon={<GraduationCap />} label="Faculties" />
            <NavLink to="/lessons" icon={<BookOpen />} label="Lessons" />
            <NavLink to="/timetable" icon={<Calendar />} label="Timetable" />
            <NavLink to="/settings" icon={<Settings />} label="Global Settings" />
          </nav>
        </div>
        
        {/* Main Content */}
        <div className="ml-64 p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/classes" element={<Classes />} />
            <Route path="/classrooms" element={<Classrooms />} />
            <Route path="/faculties" element={<Faculties />} />
            <Route path="/lessons" element={<Lessons />} />
            <Route path="/timetable" element={<Timetable />} />
            <Route path="/settings" element={<GlobalSettings />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

function NavLink({ to, icon, label }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 px-6 py-3 hover:bg-blue-800 transition-colors"
    >
      <span className="w-5 h-5">{icon}</span>
      <span>{label}</span>
    </Link>
  );
}

export default App;
