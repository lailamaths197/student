import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from "../Sidebar";

export default function DashboardLayout() {
  const navigate = useNavigate();
  
  // 1. Grab the user role out of local storage dynamically
  const userRole = localStorage.getItem('userRole') || 'admin';

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-800">
      <Sidebar />

      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <header className="flex justify-between items-center px-8 py-5 bg-slate-50 border-b border-slate-100 sticky top-0 z-20 backdrop-blur-md bg-opacity-80">
          <div className="relative w-96">
            <i className="bi bi-search absolute left-3 top-2.5 text-slate-400 text-sm"></i>
            <input type="text" placeholder="Search...." className="w-full pl-10 pr-4 py-2 rounded-full border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm shadow-sm transition" />
          </div>
          
          <div className="flex items-center gap-6">
            <button className="relative text-slate-600 hover:text-indigo-600 p-1.5 rounded-full hover:bg-slate-100 transition">
              <i className="bi bi-bell text-xl"></i>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-600 rounded-full"></span>
            </button>
            <div className="flex items-center gap-3 border-l border-slate-200 pl-6">
              <img src="https://unsplash.com" alt="Sarah Johnson" className="w-10 h-10 rounded-full object-cover border border-indigo-200 shadow-sm" />
              <div>
                <h4 className="font-bold text-sm leading-tight text-slate-900">
                  {userRole === 'admin' ? 'Elena Rostova' : 'Sarah Johnson'}
                </h4>
                <p className="text-xs text-slate-500 font-medium capitalize">{userRole}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-8">
          {/* CRITICAL FIX: The context object MUST be provided here */}
          <Outlet context={{ userRole }} />
        </main>
      </div>
    </div>
  );
}
