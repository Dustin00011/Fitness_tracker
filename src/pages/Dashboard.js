import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/TopBar';
import Home from './Home';
import WorkoutTracker from './WorkoutTracker';
import HealthTracking from './HealthTracking';
import Profile from './Profile';
import Analytics from './Analytics';
import CalorieTracker from './CalorieTracker';

const Dashboard = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'workouts':
        return <WorkoutTracker />;
      case 'health':
        return <HealthTracking />;
      case 'calories':
        return <CalorieTracker />;
      case 'profile':
        return <Profile />;
      case 'analytics':
        return <Analytics />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="flex h-screen bg-white dark:bg-gray-900 transition-colors">
      {/* Sidebar */}
      <Sidebar
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        isOpen={sidebarOpen}
        onToggle={setSidebarOpen}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-auto bg-gray-50 dark:bg-gray-800 transition-colors">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
