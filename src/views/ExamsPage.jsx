import React, { useState, useMemo } from 'react';
import Unit1Basics, { unit1Data } from './exams/Unit1Basics';
import Unit2Linear, { unit2Data } from './exams/Unit2Linear';
import Unit3Quadratic, { unit3Data } from './exams/Unit3Quadratic';

export default function EduSmartDashboard() {
  const [activeTab, setActiveTab] = useState('unit3');
  const [selectedClass, setSelectedClass] = useState('class10A');
  
  const [studentData, setStudentData] = useState({
    unit1: unit1Data,
    unit2: unit2Data,
    unit3: unit3Data
  });

  const handleScoreChange = (studentId, subject, value) => {
    const numericValue = Math.min(100, Math.max(0, parseInt(value) || 0));
    setStudentData(prev => ({
      ...prev,
      [activeTab]: {
        ...prev[activeTab],
        [selectedClass]: prev[activeTab][selectedClass].map(student =>
          student.id === studentId ? { ...student, [subject]: numericValue } : student
        )
      }
    }));
  };

  const currentStudents = studentData[activeTab][selectedClass] || [];

  const stats = useMemo(() => {
    if (!currentStudents.length) return { average: 0, highest: 0, passRate: 0 };
    let totalScoreSum = 0, highestSum = 0, passedStudentsCount = 0;

    currentStudents.forEach(stu => {
      const sum = stu.math + stu.advAlgebra + stu.statistics;
      totalScoreSum += sum;
      if (sum > highestSum) highestSum = sum;
      if ((sum / 3) >= 60) passedStudentsCount++;
    });

    return {
      average: Math.round(totalScoreSum / currentStudents.length),
      highest: highestSum,
      passRate: Math.round((passedStudentsCount / currentStudents.length) * 100)
    };
  }, [currentStudents]);

  const calculateGrade = (avg) => {
    if (avg >= 90) return { text: 'Grade A+', color: 'text-indigo-600' };
    if (avg >= 80) return { text: 'Grade A', color: 'text-emerald-600' };
    if (avg >= 70) return { text: 'Grade B', color: 'text-blue-600' };
    return { text: 'Grade C', color: 'text-amber-600' };
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans antialiased text-slate-800">
      

      {/* Main Panel */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-18 bg-white border-b border-slate-100 flex items-center justify-between px-8 shrink-0">
          <div className="w-96 relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
            <input type="text" placeholder="Search...../" className="w-full pl-10 pr-4 py-2 bg-slate-100/80 rounded-xl text-xs font-semibold text-slate-600 outline-none border border-transparent focus:bg-white focus:border-slate-200 transition-all"/>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <img src="https://unsplash.com" alt="Sarah Johnson" className="w-9 h-9 rounded-full object-cover ring-2 ring-slate-100"/>
              <div className="leading-tight">
                <div className="text-xs font-bold text-slate-800">Sarah Johnson</div>
                <div className="text-[10px] font-semibold text-slate-400">Teacher</div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-8 overflow-y-auto space-y-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">Exam Marks</h1>
              <p className="text-sm font-medium text-slate-400 mt-0.5">Enter marks and track student performance</p>
            </div>
            <button className="bg-[#4F39F6] hover:bg-[#3d29dd] text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md shadow-[#4F39F6]/10 transition-all transform active:scale-98">Publish Marks</button>
          </div>

          {/* Cards Dynamic Performance Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'Average score', subtitle: 'Across all subjects', value: `${stats.average}/300`, icon: '📘' },
              { label: 'Highest score', subtitle: 'Top performer', value: `${stats.highest}/300`, icon: '📘' },
              { label: 'Pass Rate', subtitle: '≥60% threshold', value: `${stats.passRate}%`, icon: '📊' }
            ].map((card, i) => (
              <div key={i} className="bg-white border border-slate-100 rounded-2xl p-6 flex items-start gap-4 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-lg">{card.icon}</div>
                <div>
                  <div className="text-2xl font-black text-slate-900 tracking-tight">{card.value}</div>
                  <div className="text-xs font-bold text-slate-800 mt-1">{card.label}</div>
                  <div className="text-[10px] font-semibold text-slate-400">{card.subtitle}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Tab Selector Links */}
          <div className="flex flex-wrap gap-3">
            {[
              { id: 'unit1', label: 'Unit 1 - Algebra basics', date: 'Feb 2026' },
              { id: 'unit2', label: 'Unit 2 - Linear Equations', date: 'Mar 2026' },
              { id: 'unit3', label: 'Unit 3 - Quadratic Equations', date: 'Apr 2026' },
            ].map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm ${activeTab === tab.id ? 'bg-[#4F39F6] text-white' : 'bg-white border border-slate-200 text-slate-500 hover:bg-slate-50'}`}>
                {tab.label} <span className="text-slate-400 font-normal ml-1">{tab.date}</span>
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">Marks Entry class {selectedClass === 'class10A' ? '10A' : '10B'}</h3>
                <p className="text-xs font-medium text-slate-400 mt-0.5">Enter Score for Each subject out of 100</p>
              </div>
              <div className="relative">
                <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)} className="pl-4 pr-8 py-2 border border-slate-200 bg-white rounded-xl text-xs font-bold text-slate-700 shadow-sm outline-none cursor-pointer">
                  <option value="class10A">Class 10 A</option>
                  <option value="class10B">Class 10 B</option>
                </select>
              </div>
            </div>

            {/* Render Target Sub Tab Array Rows Component */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 text-[10px] font-extrabold text-slate-400 tracking-wider uppercase bg-slate-50/50">
                      <th className="py-4 px-8">STUDENT</th>
                      <th className="py-4 px-4 text-center w-36">MATHEMATICS</th>
                      <th className="py-4 px-4 text-center w-36">ADV ALGEBRA</th>
                      <th className="py-4 px-4 text-center w-36">STATITICS</th>
                      <th className="py-4 px-8 text-right">PERFORMANCE</th>
                    </tr>
                  </thead>
                  
                  {activeTab === 'unit1' && <Unit1Basics students={currentStudents} handleScoreChange={handleScoreChange} calculateGrade={calculateGrade} />}
                  {activeTab === 'unit2' && <Unit2Linear students={currentStudents} handleScoreChange={handleScoreChange} calculateGrade={calculateGrade} />}
                  {activeTab === 'unit3' && <Unit3Quadratic students={currentStudents} handleScoreChange={handleScoreChange} calculateGrade={calculateGrade} />}
                
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
