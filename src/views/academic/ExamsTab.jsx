import React, { useState } from 'react';

export default function ExamsTab({ examsList, onDeleteExam }) {
  const [expandedId, setExpandedId] = useState('ex-1');

  return (
    <div className="space-y-4">
      {examsList.map((exam) => {
        const isExpanded = expandedId === exam.id;
        return (
          <div key={exam.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden transition-all duration-300">
            <div onClick={() => setExpandedId(isExpanded ? null : exam.id)} className="p-5 flex items-center justify-between cursor-pointer hover:bg-slate-50/50 transition select-none">
              <div className="flex items-center gap-4">
                <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl h-11 w-11 flex items-center justify-center"><i className="bi bi-journal-check text-lg"></i></div>
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-bold text-slate-900 leading-none">{exam.title}</h3>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                      exam.status === 'Completed' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                      exam.status === 'Scheduled' ? 'bg-teal-50 text-teal-600 border-teal-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                    }`}>{exam.status}</span>
                  </div>
                  <p className="text-xs text-slate-400 font-medium mt-1">{exam.date} . <span className="text-slate-500 font-semibold">{exam.meta}</span></p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {exam.metric && <span className="text-xs font-bold text-emerald-500 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-md">{exam.metric}</span>}
                <div className="flex gap-2">
                  <button onClick={(e) => e.stopPropagation()} className="text-slate-400 hover:text-indigo-600 p-1"><i className="bi bi-pencil-square text-base"></i></button>
                  <button onClick={(e) => { e.stopPropagation(); onDeleteExam(exam.id); }} className="text-slate-400 hover:text-rose-600 p-1"><i className="bi bi-trash text-base"></i></button>
                </div>
                <i className={`bi bi-chevron-down text-slate-400 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}></i>
              </div>
            </div>

            {isExpanded && exam.students && exam.students.length > 0 && (
              <div className="border-t border-slate-50 px-5 pb-5">
                <table className="w-full text-left border-collapse mt-2">
                  <thead>
                    <tr className="text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                      <th className="py-3 w-12">#</th>
                      <th className="py-3">Student</th>
                      <th className="py-3">Marks</th>
                      <th className="py-3">%</th>
                      <th className="py-3">Grade</th>
                      <th className="py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs font-semibold text-slate-700 divide-y divide-slate-50">
                    {exam.students.map((stu, sIdx) => (
                      <tr key={sIdx} className={stu.result === 'Fail' ? 'bg-rose-50/30' : ''}>
                        <td className="py-3.5 font-medium text-slate-400">{sIdx + 1}</td>
                        <td className="py-3.5 font-bold text-slate-800">{stu.name}</td>
                        <td className="py-3.5 font-mono text-slate-500">{stu.marks}</td>
                        <td className={`py-3.5 font-mono ${stu.result === 'Fail' ? 'text-rose-500' : 'text-slate-600'}`}>{stu.pct}</td>
                        <td className="py-3.5"><span className="border border-slate-200 px-2 py-0.5 rounded text-[10px] text-slate-500 bg-slate-50">{stu.grade}</span></td>
                        <td className="py-3.5"><span className={`px-2 py-0.5 rounded text-[10px] font-bold ${stu.result === 'Fail' ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'}`}>{stu.result}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
