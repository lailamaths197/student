import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
const INITIAL_CLASSES = [
  { id: 1, name: 'Class 10-A', subject: 'Mathematics', studentCount: 32, room: 'Room 201', schedule: 'Mon, Wed, Fri 9.00AM' },
  { id: 2, name: 'Class 10-B', subject: 'Mathematics', studentCount: 30, room: 'Room 202', schedule: 'Tue, Thurs 10.30AM' },
  { id: 3, name: 'Class 10-C', subject: 'Advanced Algebra', studentCount: 28, room: 'Room 105', schedule: 'Mon, Wed, 2.00pm' },
  { id: 4, name: 'Class 10-D', subject: 'Statistics', studentCount: 26, room: 'Room 106', schedule: 'Tues, thurs, fri 11.00AM' },
];

export default function ClassesPage() {
  const [classes, setClasses] = useState(INITIAL_CLASSES);
   const navigate = useNavigate(); // Added navigation instance

  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form Field States
  const [className, setClassName] = useState('');
  const [gradeSection, setGradeSection] = useState('');
  const [subject, setSubject] = useState('');
  const [schedule, setSchedule] = useState('');
  const [errors, setErrors] = useState({});

  // Reset and Close Modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setClassName('');
    setGradeSection('');
    setSubject('');
    setSchedule('');
    setErrors({});
  };

  // Submit Handler with Validation
  const handleCreateClassSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!className.trim()) newErrors.className = 'Class name is required';
    if (!gradeSection.trim()) newErrors.gradeSection = 'Grade / Section is required';
    if (!subject.trim()) newErrors.subject = 'Subject is required';
    if (!schedule.trim()) newErrors.schedule = 'Schedule is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Append new item to the top of the array
    const newClass = {
      id: Date.now(),
      name: `Class ${gradeSection.trim()}`,
      subject: subject.trim(),
      studentCount: 0, // Defaults new class to 0 students
      room: `Room ${Math.floor(Math.random() * 100) + 200}`, // Assigns a temporary room number
      schedule: schedule.trim()
    };

    setClasses(prev => [newClass, ...prev]);
    handleCloseModal();
  };

  return (
    <div className="w-full font-sans relative min-h-[calc(100vh-120px)] pb-20">
      
      {/* HEADER ROW */}
      <section className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">My Classes</h1>
          <p className="text-sm text-slate-500">Manage at your assigned classes and subjects</p>
        </div>
        <button 
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#4F39F6] text-white font-bold text-sm rounded-xl hover:bg-[#3b27db] shadow-md shadow-indigo-600/10 transition cursor-pointer"
        >
          <span>New Class</span>
        </button>
      </section>

      {/* MATRIX CLASS CARDS GRID */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {classes.map((cls) => (
          <div key={cls.id} className="bg-white rounded-[28px] p-6 border border-slate-100 shadow-sm flex flex-col justify-between">
            
            {/* Top Info section */}
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#EEECFF] text-[#4F39F6] flex items-center justify-center text-xl font-bold shrink-0">
                📖
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900 leading-tight">{cls.name}</h3>
                <p className="text-xs font-bold text-[#4F39F6] mt-0.5">{cls.subject}</p>
              </div>
            </div>

            {/* Middle Specifications */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-slate-400 flex items-center gap-1.5">👥 Students</span>
                <span className="text-slate-900 text-sm font-extrabold">{cls.studentCount}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-slate-400 flex items-center gap-1.5">📍 Room</span>
                <span className="text-slate-900 font-extrabold">{cls.room}</span>
              </div>
              <div className="pt-2">
                <span className="inline-block px-3 py-1 bg-slate-50 text-slate-400 font-medium text-[10px] rounded-lg border border-slate-100">
                  {cls.schedule}
                </span>
              </div>
            </div>

            {/* Bottom Actions Row */}
<div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-50">
  <button 
    type="button" 
    onClick={() => navigate(`/students?classId=${cls.id}`)} // Navigates to students page
    className="py-2.5 px-3 bg-[#4F39F6] hover:bg-[#3b27db] text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
  >
    <span>View Students</span>
  </button>
  <button 
    type="button" 
    onClick={() => navigate(`/teacherattendance`)} // Alternative URL pattern: path parameter
    className="py-2.5 px-3 bg-[#4F39F6] hover:bg-[#3b27db] text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
  >
    <span>Attendance</span>
  </button>
</div>


          </div>
        ))}
      </section>

      {/* 🔳 POPUP MODAL OVERLAY */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4" style={{ zIndex: 9999 }}>
          <div className="bg-white rounded-[28px] w-full max-w-md p-8 shadow-2xl border border-slate-100 transform scale-100 transition-all">
            
            <h2 className="text-lg font-black text-slate-900 mb-6">Create New Class</h2>

            <form onSubmit={handleCreateClassSubmit} className="space-y-4">
              
              {/* Form Grid Row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-700">Class Name</label>
                  <input 
                    type="text" 
                    placeholder="Maths"
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                    className={`w-full border px-4 py-2 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-[#4F39F6] text-slate-800 bg-white ${errors.className ? 'border-rose-400 bg-rose-50/10' : 'border-slate-200'}`}
                  />
                  {errors.className && <span className="text-[10px] text-rose-500 font-bold">{errors.className}</span>}
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-700">Grade / Section</label>
                  <input 
                    type="text" 
                    placeholder="eg 10A"
                    value={gradeSection}
                    onChange={(e) => setGradeSection(e.target.value)}
                    className={`w-full border px-4 py-2 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-[#4F39F6] text-slate-800 bg-white ${errors.gradeSection ? 'border-rose-400 bg-rose-50/10' : 'border-slate-200'}`}
                  />
                  {errors.gradeSection && <span className="text-[10px] text-rose-500 font-bold">{errors.gradeSection}</span>}
                </div>
              </div>

              {/* Subject Input */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">Subject</label>
                <input 
                  type="text" 
                  placeholder="eg midterm maths"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className={`w-full border px-4 py-2 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-[#4F39F6] text-slate-800 bg-white ${errors.subject ? 'border-rose-400 bg-rose-50/10' : 'border-slate-200'}`}
                />
                {errors.subject && <span className="text-[10px] text-rose-500 font-bold">{errors.subject}</span>}
              </div>

              {/* Schedule Input */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">Schedule</label>
                <input 
                  type="text" 
                  placeholder="dd-mm-yyyy"
                  value={schedule}
                  onChange={(e) => setSchedule(e.target.value)}
                  className={`w-full border px-4 py-2 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-[#4F39F6] text-slate-800 bg-white ${errors.schedule ? 'border-rose-400 bg-rose-50/10' : 'border-slate-200'}`}
                />
                {errors.schedule && <span className="text-[10px] text-rose-500 font-bold">{errors.schedule}</span>}
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button 
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 border border-slate-200 text-slate-700 text-xs font-bold rounded-xl hover:bg-slate-50 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-[#4F39F6] hover:bg-[#3b27db] text-white text-xs font-bold rounded-xl transition cursor-pointer shadow-md"
                >
                  Create Class
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

{/* FLOATING ACTION TOOL: AI ASSISTANT FIXED ANCHOR WIDGET */}
      <div className="fixed bottom-6 right-8 z-40">
        <button 
          type="button"
          className="flex items-center gap-2 px-5 py-3 bg-[#4F39F6] text-white font-bold text-sm rounded-full hover:bg-[#3b27db] shadow-xl shadow-indigo-600/30 transition transform hover:scale-105 cursor-pointer"
        >
          <span>✨ AI Assistant</span>
        </button>
      </div>

    </div>
  );
}