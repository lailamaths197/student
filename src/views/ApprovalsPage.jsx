import React, { useState } from 'react';
import SummaryCards from './approvals/SummaryCards';
import AllRequestsTab from './approvals/AllRequestsTab';
import PendingRequestsTab from './approvals/PendingRequestsTab';

const INITIAL_DATA = [
  { id: 1, name: 'Sarah Connor', role: 'Teacher', type: 'Medical Leave request for 3 days', category: 'Leave Request', date: '2026-04-10', status: 'Pending' },
  { id: 2, name: 'Sarah Connor', role: 'Teacher', type: 'Medical Leave request for 3 days', category: 'Leave Request', date: '2026-04-10', status: 'Approved' },
  { id: 3, name: 'Sarah Connor', role: 'Teacher', type: 'Medical Leave request for 3 days', category: 'Leave Request', date: '2026-04-10', status: 'Approved' },
  { id: 4, name: 'Sarah Connor', role: 'Teacher', type: 'Medical Leave request for 3 days', category: 'Leave Request', date: '2026-04-10', status: 'Pending' },
  { id: 5, name: 'John Doe', role: 'Teacher', type: 'Casual Leave request for 1 day', category: 'Leave Request', date: '2026-04-11', status: 'Pending' },
  { id: 6, name: 'Sarah Connor', role: 'Teacher', type: 'Medical Leave request for 3 days', category: 'Leave Request', date: '2026-04-10', status: 'Rejected' },
];

export default function ApprovalsPage() {
  const [requests, setRequests] = useState(INITIAL_DATA);
  const [currentTab, setCurrentTab] = useState('all'); 
  const [searchQuery, setSearchQuery] = useState(''); // Shared search state

  const handleUpdateStatus = (id, newStatus) => {
    setRequests(prev => prev.map(item => item.id === id ? { ...item, status: newStatus } : item));
  };

  // Base Filter: Matches search text against student name
  const filteredData = requests.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 bg-slate-50 min-h-screen w-full font-sans">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Approvals</h1>
        <p className="text-sm text-gray-500">Configure school profile, permission and integration</p>
      </div>

      <SummaryCards />

      {/* Navigation Sub-Tabs Toggle Bar */}
      <div className="flex gap-2 bg-slate-100 p-1 rounded-xl w-fit mb-6">
        <button
          onClick={() => setCurrentTab('all')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            currentTab === 'all' ? 'bg-[#2563EB] text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          All Request
        </button>
        <button
          onClick={() => setCurrentTab('pending')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            currentTab === 'pending' ? 'bg-[#2563EB] text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Pending
        </button>
      </div>

      {/* Renders child view tabs with shared search query metrics */}
      <div className="mt-4">
        {currentTab === 'all' ? (
          <AllRequestsTab 
            requests={filteredData} 
            searchQuery={searchQuery} 
            setSearchQuery={setSearchQuery} 
          />
        ) : (
          <PendingRequestsTab 
            requests={filteredData} 
            searchQuery={searchQuery} 
            setSearchQuery={setSearchQuery} 
            onAction={handleUpdateStatus} 
          />
        )}
      </div>
    </div>
  );
}
