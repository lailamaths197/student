import React, { useState } from 'react';
import SchoolProfileTab from './settings/SchoolProfileTab'; // ✅ IMPORT NEW SUBTAB COMPONENT
import AcademicYearTab from './settings/AcademicYearTab';
import RolesPermissionTab from './settings/RolesPermissionTab';
import IntegrationTab from './settings/IntegrationTab';

export default function SettingsPage() {
  const [activeSubTab, setActiveSubTab] = useState('profile'); // ✅ Change initialization to default straight to 'profile' view

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* HEADER ROW DESCRIPTION */}
      <section className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Settings</h1>
        <p className="text-sm text-slate-500 mt-0.5">Configure school profile, permisson and integration</p>
      </section>

      {/* STRIP SUB-TAB NAVIGATION TOGGLE BAR ROW */}
      <section className="flex flex-wrap gap-2 mb-6 bg-white p-1.5 rounded-2xl border border-slate-100 w-max max-w-full shadow-xs animate-scaleIn">
        <button 
          onClick={() => setActiveSubTab('profile')} 
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeSubTab === 'profile' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800 bg-white'
          }`}
        >
          <i className="bi bi-building"></i> School Profile
        </button>
        <button 
          onClick={() => setActiveSubTab('roles')} 
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeSubTab === 'roles' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800 bg-white'
          }`}
        >
          <i className="bi bi-shield-check"></i> Roles & permission
        </button>
        <button 
          onClick={() => setActiveSubTab('academic')} 
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeSubTab === 'academic' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800 bg-white'
          }`}
        >
          <i className="bi bi-calendar-range"></i> Academic Year
        </button>
        <button 
          onClick={() => setActiveSubTab('integration')} 
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeSubTab === 'integration' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800 bg-white'
          }`}
        >
          <i className="bi bi-plugin"></i> Integration
        </button>
      </section>

      {/* ACTIVE SUB-TAB VIEW RENDER VIEWPORT */}
      <main className="mt-4">
        {activeSubTab === 'profile' && <SchoolProfileTab />} {/* ✅ MOUNT SCHOOL PROFILE SUBTAB */}
        {activeSubTab === 'academic' && <AcademicYearTab />}
        {activeSubTab === 'roles' && <RolesPermissionTab />}
        {activeSubTab === 'integration' && <IntegrationTab />}
      </main>

    </div>
  );
}
