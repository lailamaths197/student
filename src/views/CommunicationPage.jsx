import React, { useState } from 'react';
import AnnouncementsTab from './communication/AnnouncementsTab';
import NotificationsTab from './communication/NotificationsTab';
import BroadcastTab from './communication/BroadcastTab';
import AddAnnouncementModal from './communication/modals/AddAnnouncementModal';
import FIGMA_ANNOUNCEMENTS_LIST from './communication/AnnouncementsTab'
export default function CommunicationPage() {
  const [activeSubTab, setActiveSubTab] = useState('announcements'); // Toggle: 'announcements' | 'notifications' | 'broadcast'
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Ensure your state hook loads ALL_FIGMA_ANNOUNCEMENTS, not an abbreviated list array!
const [announcements, setAnnouncements] = useState( {
    id: 'ann-1',
    title: 'Annual sports Day 2026',
    priority: 'High',
    priorityColor: 'bg-rose-50 text-rose-600 border-rose-100',
    borderColor: 'border-l-rose-500',
    content: 'We are excited to announce our annual sports day on April 25th,. All students are encouraged to participate in atleast one event. Practice Sessions start from Monday.',
    audience: 'Everyone',
    date: '2026-04-10',
    author: 'principal Johnson',
    expiry: '2026-04-25'
  },
  {
    id: 'ann-2',
    title: 'Parent teacher conference schedula',
    priority: 'Medium',
    priorityColor: 'bg-amber-50 text-amber-600 border-amber-100',
    borderColor: 'border-l-amber-500',
    content: 'The parent teacher conference is scheduled for April 20th.. Please book your slot via the parent portal. Sessions run from 9AM to 5PM.',
    audience: 'Parent, Staff',
    date: '2026-04-08',
    author: 'Admin office',
    expiry: ''
  },
  {
    id: 'ann-3',
    title: 'Library Book Return Reminder',
    priority: 'Low',
    priorityColor: 'bg-blue-50 text-blue-600 border-blue-100',
    borderColor: 'border-l-blue-500',
    content: 'The parent teacher conference is scheduled for April 20th.. Please book your slot via the parent portal. Sessions run from 9AM to 5PM.',
    audience: 'Student',
    date: '2026-04-08',
    author: 'Library staff',
    expiry: ''
  },
  {
    id: 'ann-4',
    title: 'Science Fair Registration open',
    priority: 'Medium',
    priorityColor: 'bg-amber-50 text-amber-600 border-amber-100',
    borderColor: 'border-l-amber-500',
    content: 'The parent teacher conference is scheduled for April 20th.. Please book your slot via the parent portal. Sessions run from 9AM to 5PM.',
    audience: 'Student',
    date: '2026-04-08',
    author: 'Science department',
    expiry: ''
  },
  {
    id: 'ann-5',
    title: 'School Fee Payment Due Date',
    priority: 'High',
    priorityColor: 'bg-rose-50 text-rose-600 border-rose-100',
    borderColor: 'border-l-rose-500',
    content: 'Term 2 school fee payments are due by next Friday. Please settle outstanding invoices via the online portal or visit the finance office to prevent late penalties.',
    audience: 'Parent',
    date: '2026-04-05',
    author: 'Accounts Office',
    expiry: '2026-04-15'
  },
  {
    id: 'ann-6',
    title: 'Upcoming Parent-Teacher Meeting',
    priority: 'Medium',
    priorityColor: 'bg-amber-50 text-amber-600 border-amber-100',
    borderColor: 'border-l-amber-500',
    content: 'The terminal progress review and parent-teacher meeting will be held on campus this weekend. Time slot distribution list has been sent to your registered email IDs.',
    audience: 'Everyone',
    date: '2026-04-04',
    author: 'Academic Council',
    expiry: ''
  });

  const handleAddNewAnnouncement = (newRecord) => {
    setAnnouncements(prev => [newRecord, ...prev]);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* HEADER TOP BAR PANEL ACTION AREA */}
      <section className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Communication</h1>
          <p className="text-sm text-slate-500 mt-0.5">Announcements, notifications and broadcasts</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-md shadow-indigo-100 transition cursor-pointer"
        >
          <i className="bi bi-plus-lg text-xs"></i> New Announcememnt
        </button>
      </section>

      {/* STRIP SUB TAB TOGGLE INTERACTION BUTTON BAR ROW */}
      <section className="flex flex-wrap gap-2 mb-6">
        <button onClick={() => setActiveSubTab('announcements')} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${activeSubTab === 'announcements' ? 'bg-[#EBF7F2] text-[#0F6A4A] border-[#D1EBE0] shadow-xs' : 'bg-white text-slate-600 border-slate-200'}`}><i className="bi bi-megaphone"></i> Announcements</button>
        <button onClick={() => setActiveSubTab('notifications')} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${activeSubTab === 'notifications' ? 'bg-[#EBF7F2] text-[#0F6A4A] border-[#D1EBE0] shadow-xs' : 'bg-white text-slate-600 border-slate-200'}`}><i className="bi bi-bell"></i> Notifications</button>
        <button onClick={() => setActiveSubTab('broadcast')} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${activeSubTab === 'broadcast' ? 'bg-[#EBF7F2] text-[#0F6A4A] border-[#D1EBE0] shadow-xs' : 'bg-white text-slate-600 border-slate-200'}`}><i className="bi bi-broadcast"></i> Broadcast</button>
      </section>

      {/* INNER VIEWPORT ACTIVE SUB MODULE PANEL RENDERS CONTAINER */}
      <main className="mt-4">
        {activeSubTab === 'announcements' && <AnnouncementsTab announcementsList={announcements} />}
        {activeSubTab === 'notifications' && <NotificationsTab />}
        {activeSubTab === 'broadcast' && <BroadcastTab />}
      </main>

      {/* OPERATIONAL CREATION ACTION MODAL POPUP WRAPPER */}
      <AddAnnouncementModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleAddNewAnnouncement} />

    </div>
  );
}
