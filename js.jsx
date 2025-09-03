import { useState } from 'react';
import { Home, BookOpen, Download, Book, Beaker, Globe, Calculator, Award, Clock, Trophy, Star, Play, ChevronDown, Menu, Bell } from 'lucide-react';

export default function InteractiveDashboard() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Dashboard data
  const dashboardStats = {
    lessonsCompleted: 24,
    averageScore: 87,
    studyTime: '12.5h',
    studyStreak: 7
  };

  const subjects = [
    { name: 'Mathematics', lessons: 12, color: 'bg-blue-500', icon: Calculator },
    { name: 'Science', lessons: 8, color: 'bg-green-500', icon: Beaker },
    { name: 'English', lessons: 15, color: 'bg-purple-500', icon: Book },
    { name: 'Geography', lessons: 6, color: 'bg-orange-500', icon: Globe }
  ];

  const achievements = [
    { title: 'Math Master', description: 'Completed 10 math lessons', time: '2 days ago', icon: Calculator, color: 'bg-orange-500' },
    { title: 'Perfect Score', description: '100% on Science Quiz', time: '1 week ago', icon: Star, color: 'bg-yellow-500' }
  ];

  const availableCourses = [
    { title: 'Advanced Mathematics', subject: 'mathematics', rating: 4.8, color: 'bg-blue-500', image: '👨‍🏫' },
    { title: 'Chemistry Fundamentals', subject: 'science', rating: 4.9, color: 'bg-green-500', image: '🧪' },
    { title: 'English Literature', subject: 'english', rating: 4.7, color: 'bg-purple-500', image: '📚' }
  ];

  // Navigation handler
  const handleNavigation = (page) => setCurrentPage(page);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-white shadow-lg transition-all duration-300`}>
        <div className="p-4 flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">EL</span>
          </div>
          {sidebarOpen && <span className="font-bold text-xl text-gray-800">EduLearn</span>}
        </div>

        {/* Navigation */}
        <nav className="mt-8">
          <div className="px-4 mb-4">
            {sidebarOpen && <span className="text-gray-500 text-sm font-medium">DASHBOARD</span>}
          </div>
          <NavItem icon={Home} label="Home" onClick={() => handleNavigation('home')} active={currentPage === 'home'} sidebarOpen={sidebarOpen} />
          <NavItem icon={BookOpen} label="Progress" onClick={() => handleNavigation('progress')} active={currentPage === 'progress'} sidebarOpen={sidebarOpen} />
          <NavItem icon={Download} label="Downloads" onClick={() => handleNavigation('downloads')} active={currentPage === 'downloads'} sidebarOpen={sidebarOpen} />

          <div className="px-4 mb-4 mt-8">
            {sidebarOpen && <span className="text-gray-500 text-sm font-medium">SUBJECTS</span>}
          </div>
          {subjects.map((subject) => (
            <NavItem key={subject.name} icon={subject.icon} label={subject.name} badge={subject.lessons} onClick={() => handleNavigation(subject.name.toLowerCase())} active={currentPage === subject.name.toLowerCase()} sidebarOpen={sidebarOpen} />
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center space-x-4">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-gray-100 rounded-lg">
                <Menu className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Online - Content Synced</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button onClick={() => handleNavigation('dashboard')} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
                Sign Up
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6">
          <h1 className="text-2xl font-bold">Content Goes Here...</h1>
        </main>
      </div>
    </div>
  );
}

// Navigation Item Component
function NavItem({ icon: Icon, label, badge, onClick, active, sidebarOpen }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center space-x-3 w-full px-4 py-2 text-left hover:bg-blue-50 hover:text-blue-600 transition-colors ${
        active ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600' : 'text-gray-700'
      }`}
    >
      <Icon className="w-5 h-5" />
      {sidebarOpen && (
        <>
          <span>{label}</span>
          {badge && <span className="ml-auto bg-blue-500 text-white text-xs px-2 py-1 rounded-full">{badge}</span>}
        </>
      )}
    </button>
  );
}
