import React, { useState } from 'react';
import ClassesTab from './academic/ClassesTab';
import SubjectsTab from './academic/SubjectsTab';
import TimetableTab from './academic/TimetableTab';
import ExamsTab from './academic/ExamsTab';

import AddClassModal from './academic/modals/AddClassModal';
import AddSubjectModal from './academic/modals/AddSubjectModal';
import AddExamModal from './academic/modals/AddExamModal';

export default function AcademicPage() {
  const [activeSubTab, setActiveSubTab] = useState('classes');
  const [searchQuery, setSearchQuery] = useState('');

  // UNIFIED APPLICATION STATE LIST HOLDERS
  const [classes, setClasses] = useState([
     { id: 'cls-1', grade: 'Grade 5', section: 'A', room: 'Room 101', studentsCount: 32, teacher: 'Sarah Connor', schedule: 'Mon - Fri 8:00-15:00', badgeColor: 'bg-indigo-600' },
    { id: 'cls-2', grade: 'Grade 6', section: 'B', room: 'Room 205', studentsCount: 28, teacher: 'Robert Chen', schedule: 'Mon - Fri 8:00-15:30', badgeColor: 'bg-purple-600' },
    { id: 'cls-3', grade: 'Grade 4', section: 'A', room: 'Room 103', studentsCount: 30, teacher: 'Maria Santos', schedule: 'Mon - Fri 8:00-14:30', badgeColor: 'bg-violet-600' },
    { id: 'cls-4', grade: 'Grade 7', section: 'C', room: 'Room 101', studentsCount: 32, teacher: 'James Porter', schedule: 'Mon - Fri 8:00-15:00', badgeColor: 'bg-indigo-700' },
    { id: 'cls-5', grade: 'Grade 5', section: 'B', room: 'Room 205', studentsCount: 28, teacher: 'Lisa Park', schedule: 'Mon - Fri 8:00-15:30', badgeColor: 'bg-indigo-500' },
    { id: 'cls-6', grade: 'Grade 8', section: 'A', room: 'Room 103', studentsCount: 30, teacher: 'Alice Johnson', schedule: 'Mon - Fri 8:00-14:30', badgeColor: 'bg-purple-800' },
    { id: 'cls-7', grade: 'Grade 3', section: 'A', room: 'Room 101', studentsCount: 32, teacher: 'David Kim', schedule: 'Mon - Fri 8:00-15:00', badgeColor: 'bg-blue-600' }
  ]);
  const [subjects, setSubjects] = useState([
    { name: 'Mathematics', code: 'MATH101', teacher: 'Sarah Connor', hours: '5h', grade: 'Grade 5' },
    { name: 'Science', code: 'SCI101', teacher: 'Robert Chen', hours: '5h', grade: 'Grade 3' },
    { name: 'English', code: 'ENG101', teacher: 'Maria Santos', hours: '5h', grade: 'Grade 7' },
    { name: 'History', code: 'HIS101', teacher: 'James Porter', hours: '5h', grade: 'Grade 4' },
    { name: 'Arts', code: 'ART101', teacher: 'Lisa park', hours: '5h', grade: 'Grade 8' },
    { name: 'Physical education', code: 'PE101', teacher: 'David kim', hours: '5h', grade: 'Grade 6' }
  ]);

  const [exams, setExams] = useState([
    { id: 'ex-1', title: 'English Writing Assessment', status: 'Completed', date: 'April 16 2026', meta: 'Grade 6 . English', metric: '4/6 Passed', students: [
      { name: 'Olivia Williams', marks: '42/100', pct: '42%', grade: 'B', result: 'Fail' },
      { name: 'Ethan Jones', marks: '48/100', pct: '48%', grade: 'B', result: 'Fail' },
      { name: 'Ava Davis', marks: '54/100', pct: '54%', grade: 'B', result: 'Pass' },
      { name: 'Masson Garcia', marks: '60/100', pct: '60%', grade: 'A', result: 'Pass' },
      { name: 'Sophia Martinez', marks: '66/100', pct: '66%', grade: 'A', result: 'Pass' },
      { name: 'James Hernandez', marks: '72/100', pct: '72%', grade: 'A', result: 'Pass' }
    ]},
    { id: 'ex-2', title: 'Unit Test Mathematics', status: 'Completed', date: 'April 18 2026', meta: 'Grade 5 . Mathematics', metric: '3/8 Passed', students: [] },
    { id: 'ex-3', title: 'Mid Term Examination', status: 'Scheduled', date: 'April 20-25 2026', meta: 'Grade 5-8 . All Subjects', metric: '8/8 Passed', students: [] },
    { id: 'ex-4', title: 'Final Exam Term 1', status: 'Planning', date: 'May 5-15 2026', meta: 'Grade 3-8 . All Subjects', metric: '', students: [] },
    { id: 'ex-5', title: 'Science Lab Practical', status: 'Upcoming', date: 'Apr 22 2026', meta: 'Grade 7-8 . Science', metric: '', students: [] }
  ]);

  const [isClassModalOpen, setIsClassModalOpen] = useState(false);
  const [isSubjectModalOpen, setIsSubjectModalOpen] = useState(false);
  const [isExamModalOpen, setIsExamModalOpen] = useState(false);

  // APPEND ENGINE FUNCTIONS
  const handleAddClass = (newClass) => setClasses(prev => [newClass, ...prev]);
  const handleAddSubject = (newSub) => setSubjects(prev => [newSub, ...prev]);
  const handleAddExam = (newEx) => setExams(prev => [newEx, ...prev]);

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Academic Management</h1>
          <p className="text-sm text-slate-500 mt-0.5">Classes, subject, Timetable and exams</p>
        </div>
        <button 
          onClick={() => activeSubTab === 'subjects' ? setIsSubjectModalOpen(true) : activeSubTab === 'exams' ? setIsExamModalOpen(true) : setIsClassModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#2563EB] text-white font-semibold text-sm rounded-xl shadow-md transition"
        >
          <i className="bi bi-plus-lg"></i> {activeSubTab === 'subjects' ? 'Add Subject' : activeSubTab === 'exams' ? 'Add Exam' : 'Add Class'}
        </button>
      </section>

      {/* FILTER SEARCH BAR BAR CONTROLS */}
      <section className="mb-6">
        <div className="relative w-full max-w-xl">
          <i className="bi bi-search absolute left-4 top-3 text-slate-400 text-sm"></i>
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search workspace context panels..." className="w-full pl-11 pr-4 py-2.5 border border-slate-200 rounded-2xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm" />
        </div>
      </section>

      {/* STRIP TABS STRIP SELECTION CONTROLS */}
      <section className="flex flex-wrap gap-2 mb-6">
        <button onClick={() => { setActiveSubTab('classes'); setSearchQuery(''); }} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition ${activeSubTab === 'classes' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-sm' : 'bg-white text-slate-600 border-slate-200'}`}><i className="bi bi-grid-1x2"></i> Classes & sections</button>
        <button onClick={() => { setActiveSubTab('subjects'); setSearchQuery(''); }} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition ${activeSubTab === 'subjects' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-sm' : 'bg-white text-slate-600 border-slate-200'}`}><i className="bi bi-book"></i> Subjects</button>
        <button onClick={() => setActiveSubTab('timetable')} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition ${activeSubTab === 'timetable' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-sm' : 'bg-white text-slate-600 border-slate-200'}`}><i className="bi bi-clock"></i> Timetable</button>
        <button onClick={() => setActiveSubTab('exams')} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition ${activeSubTab === 'exams' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-sm' : 'bg-white text-slate-600 border-slate-200'}`}><i className="bi bi-journal-check"></i> Exams & Results</button>
      </section>

      {/* ACTIVE WORKSPACE RENDERING DISPATCH PANEL */}
      <main className="mt-4">
        {activeSubTab === 'classes' && <ClassesTab classesList={classes} searchQuery={searchQuery} onDeleteClass={(id) => setClasses(prev => prev.filter(c => c.id !== id))} />}
        {activeSubTab === 'subjects' && <SubjectsTab subjectsList={subjects} searchQuery={searchQuery} onDeleteSubject={(code) => setSubjects(prev => prev.filter(s => s.code !== code))} />}
        {activeSubTab === 'timetable' && <TimetableTab />}
        {activeSubTab === 'exams' && <ExamsTab examsList={exams} onDeleteExam={(id) => setExams(prev => prev.filter(e => e.id !== id))} />}
      </main>

      {/* COMPONENT MODAL INJECTIONS */}
      <AddClassModal isOpen={isClassModalOpen} onClose={() => setIsClassModalOpen(false)} onSave={handleAddClass} />
      <AddSubjectModal isOpen={isSubjectModalOpen} onClose={() => setIsSubjectModalOpen(false)} onSave={handleAddSubject} />
      <AddExamModal isOpen={isExamModalOpen} onClose={() => setIsExamModalOpen(false)} onSave={handleAddExam} />

    </div>
  );
}
