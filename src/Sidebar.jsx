import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

// Admin Navigation Configuration
const ADMIN_NAVIGATION = [
  { path: '/', label: 'Dashboard', iconClass: 'bi bi-grid-1x2-fill' },
  { path: '/users', label: 'User Management', iconClass: 'bi bi-people' },
  { path: '/academic', label: 'Academic', iconClass: 'bi bi-book' },
  { path: '/attendance', label: 'Attendance', iconClass: 'bi bi-calendar-check' },
  { path: '/fees', label: 'Fees', iconClass: 'bi bi-credit-card' },
  { path: '/communication', label: 'Communication', iconClass: 'bi bi-chat-left-text' },
  { path: '/reports', label: 'Reports', iconClass: 'bi bi-graph-up-arrow' },
  { path: '/documents', label: 'Documents', iconClass: 'bi bi-folder' },
  { path: '/settings', label: 'Settings', iconClass: 'bi bi-gear' },
  { path: '/approvals', label: 'Approvals', iconClass: 'bi bi-clipboard-check' },
];

// Teacher Navigation Configuration (Notice Settings is shifted to the bottom footer area instead)
const TEACHER_NAVIGATION = [
  { path: '/', label: 'Dashboard', iconClass: 'bi bi-grid-1x2-fill' },
  { path: '/classes', label: 'My Classes', iconClass: 'bi bi-journal-bookmark' },
  { path: '/students', label: 'Students', iconClass: 'bi bi-person-badge' },
  { path: '/teacherattendance', label: 'Attendance', iconClass: 'bi bi-calendar-check' },
  { path: '/assignments', label: 'Assignment', iconClass: 'bi bi-file-earmark-text' },
  { path: '/exams', label: 'Exams & Marks', iconClass: 'bi bi-award' },
  { path: '/messages', label: 'Messages', iconClass: 'bi bi-envelope' },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const userRole = localStorage.getItem('userRole') || 'admin';
  const activeNavigation = userRole === 'admin' ? ADMIN_NAVIGATION : TEACHER_NAVIGATION;

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to log out?");
    if (confirmLogout) {
      localStorage.clear();
      navigate('/login'); 
    }
  };

  return (
    <aside className="w-64 bg-[#4F39F6] text-white flex flex-col p-4 fixed h-full top-0 left-0 z-30 shadow-xl">
      
      {/* Brand Header Header */}
      <div className="flex items-center gap-3 px-2 py-4 border-b border-indigo-800/40 mb-5">
        <div className="bg-white/20 text-white p-1.5 rounded-xl text-xl flex items-center justify-center h-9 w-9 shadow-sm font-bold">
          🎓
        </div>
        <span className="text-lg font-extrabold tracking-wider">EDUSMART</span>
      </div>

      {/* Primary Navigation List Links Container */}
      <nav className="flex-1 space-y-1 overflow-y-auto pr-1 max-h-[calc(100vh-280px)]">
        {activeNavigation.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xl font-bold transition duration-200 group relative ${
                isActive 
                  ? 'bg-white/15 text-white shadow-md' 
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && <span className="absolute left-0 top-3 bottom-3 w-1 bg-white rounded-r-full" />}
                <i className={`${item.iconClass} text-base transition-transform duration-200 group-hover:scale-110`}></i> 
                <span>{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* DYNAMIC FOOTER SECTION: INCLUDES SETTINGS FOR TEACHER, AVATAR CARD, AND LOGOUT LINK */}
      <div className="border-t border-indigo-800/40 pt-3 mt-auto space-y-2">
        
        {/* Conditional placement: Renders Settings button right here only for Teachers (as shown in image 1) */}
        {userRole === 'teacher' && (
          <NavLink
            to="/settings"
            className={({ isActive }) => 
              `w-full flex items-center gap-3 px-4 py-2.5 rounded-md text-md font-bold transition duration-200 ${
                isActive ? 'bg-white/15 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <i className="bi bi-gear text-base"></i>
            <span>Settings</span>
          </NavLink>
        )}

        {/* User Card Layout Structure (Both view models) */}
        <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-2xl border border-white/5">
          <img 
            src="https://unsplash.com" 
            alt="User Avatar" 
            className="w-9 h-9 rounded-full object-cover border border-purple-400 shadow-sm shrink-0" 
          />
          <div className="overflow-hidden">
            <h4 className="font-bold text-md leading-tight text-white truncate">
              {userRole === 'admin' ? 'Elena Rostova' : 'Sarah Johnson'}
            </h4>
            <p className="text-[15px] text-purple-200 font-semibold capitalize mt-0.5">{userRole}</p>
          </div>
        </div>

        {/* Unified Logout Fire Trigger (As styled explicitly in your user listing mockup view) */}
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-bold text-rose-300 hover:bg-rose-950/40 hover:text-rose-200 transition duration-200 cursor-pointer text-left"
        >
          <i className="bi bi-box-arrow-left text-md text-rose-400"></i>
          <span>Logout</span>
        </button>
      </div>

    </aside>
  );
}
