import React from 'react';
import { useNavigate } from 'react-router-dom';

const Hero = ({ user }) => {
  const navigate = useNavigate();
  
  const getTimeBasedGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-blue-800 dark:to-indigo-900 rounded-xl shadow-xl mb-8">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-50">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>
      
      <div className="relative z-10 px-6 py-12 md:py-16 md:px-12 flex flex-col md:flex-row items-center justify-between">
        <div className="mb-8 md:mb-0 md:mr-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            {getTimeBasedGreeting()}, {user?.name || 'User'}!
          </h1>
          <p className="text-blue-100 text-lg max-w-xl">
            Welcome to your Helpdesk Pro dashboard. Here's an overview of your support activities and important metrics.
          </p>
          
          <div className="mt-6 flex flex-wrap gap-3">
            <button 
              onClick={() => navigate('/ticket-create')}
              className="bg-white text-blue-700 hover:bg-blue-50 px-5 py-2.5 rounded-lg font-medium transition-all shadow-sm"
            >
              Create New Ticket
            </button>
           <button
  onClick={() => navigate('/reports')}
  className="
    px-6 py-3 rounded-xl font-semibold
    bg-black text-white border border-gray-700
    hover:bg-white hover:text-black
    transition-colors duration-300 ease-in-out
    shadow-md hover:shadow-lg
  "
>
  View Reports
</button>


          </div>
        </div>
        
        <div className="flex-shrink-0 w-full max-w-xs">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-5 border border-white/20 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">Quick Stats</h3>
              <span className="text-xs text-blue-100 bg-blue-800/30 px-2 py-1 rounded-full">Today</span>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Open Tickets</span>
                <span className="text-white font-medium">18</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Resolved Today</span>
                <span className="text-white font-medium">6</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Response Time</span>
                <span className="text-white font-medium">2.4h</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;