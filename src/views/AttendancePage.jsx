import React, { useState } from 'react';
import StudentTab from './attendance/StudentTab';
import StaffTab from './attendance/StaffTab';

// THE AUTHENTIC PRE-LOADED DATASETS EXTRAPOLATED DIRECTLY FROM YOUR FIGMA BLUEPRINTS
const FIXED_ATTENDANCE_STATE = {
  student: [
    { id: 'ADM001', name: 'Liam Smith', rollNo: 'ADM001', departmentClass: 'Grade 5 - A', status: 'Present', remarks: '' },
    { id: 'ADM002', name: 'Noah Johnson', rollNo: 'ADM002', departmentClass: 'Grade 5 - A', status: 'Present', remarks: '' },
    { id: 'ADM003', name: 'Emily Brown', rollNo: 'ADM003', departmentClass: 'Grade 6 - B', status: 'Absent', remarks: 'Sick leave' },
    { id: 'ADM004', name: 'Olivia Williams', rollNo: 'ADM004', departmentClass: 'Grade 4 - A', status: 'Late', remarks: '15 min late' },
    { id: 'ADM005', name: 'Ethan Jones', rollNo: 'ADM005', departmentClass: 'Grade 5 - A', status: 'Present', remarks: '' },
    { id: 'ADM006', name: 'Ava Davis', rollNo: 'ADM006', departmentClass: 'Grade 6 - A', status: 'Absent', remarks: 'Family event' },
    { id: 'ADM007', name: 'Mason Garcia', rollNo: 'ADM007', departmentClass: 'Grade 4 - B', status: 'Present', remarks: '' },
    { id: 'ADM008', name: 'Sophia Martinez', rollNo: 'ADM008', departmentClass: 'Grade 7 - A', status: 'Present', remarks: '' },
    { id: 'ADM009', name: 'James Hernandez', rollNo: 'ADM009', departmentClass: 'Grade 5 - B', status: 'Present', remarks: '' },
    { id: 'ADM010', name: 'Isabella Lopez', rollNo: 'ADM010', departmentClass: 'Grade 8 - A', status: 'Present', remarks: '' },
    { id: 'ADM011', name: 'William Wilson', rollNo: 'ADM011', departmentClass: 'Grade 3 - A', status: 'Present', remarks: '' }
  ],
  staff: [
    { id: 'EMP-1001', name: 'James Anderson', rollNo: 'EMP-1001', departmentClass: 'Mathematics', role: 'Senior Teacher', status: 'Present', remarks: '' },
    { id: 'EMP-1002', name: 'Priya Sharma', rollNo: 'EMP-1002', departmentClass: 'Science', role: 'Head of department', status: 'Present', remarks: '' },
    { id: 'EMP-1003', name: 'Robert Hughes', rollNo: 'EMP-1003', departmentClass: 'English', role: 'Teacher', status: 'Present', remarks: '' },
    { id: 'EMP-1004', name: 'Elena Rodriguez', rollNo: 'EMP-1004', departmentClass: 'History', role: 'Teacher', status: 'Present', remarks: '' },
    { id: 'EMP-1005', name: 'Marcus Adebayo', rollNo: 'EMP-1005', departmentClass: 'Physical education', role: 'Coach', status: 'Present', remarks: '' },
    { id: 'EMP-1007a', name: 'Lisa Park', rollNo: 'EMP-1007', departmentClass: 'Arts', role: 'Senior Teacher', status: 'Present', remarks: '' },
    { id: 'EMP-1006', name: 'Lin Wei', rollNo: 'EMP-1006', departmentClass: 'Administration', role: 'School secretary', status: 'Present', remarks: '' },
    { id: 'EMP-1007b', name: 'Martha Jones', rollNo: 'EMP-1007', departmentClass: 'IT', role: 'IT manager', status: 'Present', remarks: '' },
    { id: 'EMP-1007c', name: 'David Kim', rollNo: 'EMP-1007', departmentClass: 'Mathematics', role: 'Teacher', status: 'Present', remarks: '' },
    { id: 'EMP-1008', name: 'Tariq Al-Fayed', rollNo: 'EMP-1008', departmentClass: 'Counselling', role: 'School counsellor', status: 'Absent', remarks: '' }
  ]
};

export default function AttendancePage() {
  const [activeTab, setActiveTab] = useState('student'); // Automatically controlled via tab row selection
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState('2026-04-14'); // Synced to Figma screenshot date
  const [filterOption, setFilterOption] = useState('all');
  const [masterRecords, setMasterRecords] = useState(FIXED_ATTENDANCE_STATE);

  // LOGIC REFLECTING REAL-TIME ROW STATUS INTERACTION CHANGES
  const handleStatusChange = (id, newStatus) => {
    setMasterRecords(prev => ({
      ...prev,
      [activeTab]: prev[activeTab].map(item => item.id === id ? { ...item, status: newStatus } : item)
    }));
  };

  const handleRemarksChange = (id, text) => {
    setMasterRecords(prev => ({
      ...prev,
      [activeTab]: prev[activeTab].map(item => item.id === id ? { ...item, remarks: text } : item)
    }));
  };

  const activeList = masterRecords[activeTab] || [];
  
  // DYNAMIC HEADER COUNTER COMPUTATIONS BASED ON RENDER VIEWPORT
  const totalPresent = activeList.filter(r => r.status === 'Present').length;
  const totalAbsent = activeList.filter(r => r.status === 'Absent').length;
  const totalLate = activeList.filter(r => r.status === 'Late').length;

  const filteredRecords = activeList.filter(record => {
    const matchesSearch = record.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          record.rollNo.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterOption === 'all' || record.departmentClass.toLowerCase().includes(filterOption.toLowerCase());
    return matchesSearch && matchesFilter;
  });

  const handleSaveBatch = () => {
    alert(`Success! Attendance register for ${activeTab === 'student' ? 'Students' : 'Staff'} on date ${selectedDate} has been saved.`);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* SECTION BANNER ROW */}
      <section className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Attendance</h1>
          <p className="text-sm text-slate-500 mt-0.5">Track and manage student and staff attendance</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 font-semibold text-sm rounded-xl hover:bg-slate-50 shadow-sm transition cursor-pointer">
          <i className="bi bi-box-arrow-up-right text-sm"></i> Export Excel
        </button>
      </section>

      {/* STRIP SELECTION TAB SWAPPERS */}
      <section className="flex gap-2 mb-6">
        <button onClick={() => { setActiveTab('student'); setFilterOption('all'); setSearchQuery(''); }} className={`flex items-center gap-2 px-4 py-2 border rounded-xl text-xs font-bold transition cursor-pointer ${activeTab === 'student' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-sm' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}><i className="bi bi-person-video3 text-sm"></i> Student Attendance</button>
        <button onClick={() => { setActiveTab('staff'); setFilterOption('all'); setSearchQuery(''); }} className={`flex items-center gap-2 px-4 py-2 border rounded-xl text-xs font-bold transition cursor-pointer ${activeTab === 'staff' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-sm' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}><i className="bi bi-shield-person text-sm"></i> Staff Attendance</button>
      </section>

      {/* METRIC CARD DASHBOARD TILES */}
      <section className="grid grid-cols-3 gap-4 mb-6 max-w-3xl">
        <div className="bg-white p-4 rounded-2xl border-l-4 border-emerald-500 border-y border-r border-slate-100 shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 text-lg"><i className="bi bi-check-circle"></i></div>
          <div><h3 className="text-xl font-black text-slate-900">{totalPresent}</h3><p className="text-xs font-semibold text-slate-400 mt-0.5">Present</p></div>
        </div>
        <div className="bg-white p-4 rounded-2xl border-l-4 border-rose-500 border-y border-r border-slate-100 shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600 text-lg"><i className="bi bi-x-circle"></i></div>
          <div><h3 className="text-xl font-black text-slate-900">{totalAbsent}</h3><p className="text-xs font-semibold text-slate-400 mt-0.5">Absent</p></div>
        </div>
        <div className="bg-white p-4 rounded-2xl border-l-4 border-amber-500 border-y border-r border-slate-100 shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 text-lg"><i className="bi bi-clock"></i></div>
          <div><h3 className="text-xl font-black text-slate-900">{totalLate}</h3><p className="text-xs font-semibold text-slate-400 mt-0.5">Late</p></div>
        </div>
      </section>

            {/* FILTER CONTROL SEGMENT TOOLBAR BAR CONTROLS */}
      <section className="bg-white p-4 rounded-t-2xl border border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <i className="bi bi-search absolute left-3.5 top-2.5 text-slate-400 text-sm"></i>
            <input 
              type="text" 
              value={searchQuery} 
              onChange={(e) => setSearchQuery(e.target.value)} 
              placeholder={activeTab === 'student' ? "Search Student or roll no......" : "Search Staff member..."} 
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl bg-slate-50/50 text-sm focus:outline-none focus:bg-white transition" 
            />
          </div>
          <div className="relative w-full sm:w-44 flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 shadow-sm">
            <i className="bi bi-calendar3 text-slate-400 text-sm mr-2.5"></i>
            <input 
              type="date" 
              value={selectedDate} 
              onChange={(e) => setSelectedDate(e.target.value)} 
              className="bg-transparent text-sm font-bold text-slate-700 focus:outline-none w-full text-center cursor-pointer uppercase" 
            />
          </div>
          
          <div className="relative w-full sm:w-44 flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 shadow-sm">
            <i className="bi bi-funnel text-slate-400 text-sm mr-2"></i>
            <select 
              value={filterOption} 
              onChange={(e) => setFilterOption(e.target.value)} 
              className="bg-transparent text-sm font-semibold text-slate-700 focus:outline-none cursor-pointer w-full pr-1"
            >
              <option value="all">
                {activeTab === 'student' ? 'All Grades' : 'All Departments'}
              </option>
              {activeTab === 'student' ? (
                ['Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8'].map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))
              ) : (
                ['Mathematics', 'Science', 'English', 'History', 'Physical education', 'Arts', 'Administration', 'IT', 'Counselling'].map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))
              )}
            </select>
          </div>
        </div>
        <button 
          onClick={handleSaveBatch} 
          className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md cursor-pointer transition"
        >
          Save Batch
        </button>
      </section>

      {/* RENDER DYNAMIC TABULAR SHEET DATA TILES */}
      <section className="bg-white rounded-b-2xl border-x border-b border-slate-100 shadow-sm overflow-hidden">
        {activeTab === 'student' ? (
          <StudentTab 
            records={filteredRecords} 
            onStatusChange={handleStatusChange} 
            onRemarksChange={handleRemarksChange} 
          />
        ) : (
          <StaffTab 
            records={filteredRecords} 
            onStatusChange={handleStatusChange} 
            onRemarksChange={handleRemarksChange} 
          />
        )}
      </section>
</div>
  )}