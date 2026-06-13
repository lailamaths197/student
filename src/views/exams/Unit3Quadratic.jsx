import React from 'react';

export const unit3Data = {
  class10A: [
    { id: "STU-2023-001", name: "Emma Watson", avatar: "https://unsplash.com", math: 92, advAlgebra: 88, statistics: 95 },
    { id: "STU-2023-118", name: "Sophia Chen", avatar: "https://unsplash.com", math: 78, advAlgebra: 82, statistics: 95 },
    { id: "STU-2023-055", name: "Lucas Garcia", avatar: "https://unsplash.com", math: 65, advAlgebra: 70, statistics: 68 },
    { id: "STU-2023-227", name: "Aarohi Patel", avatar: "https://unsplash.com", math: 82, advAlgebra: 79, statistics: 84 },
  ],
  class10B: [
    { id: "STU-2023-089", name: "Olivia Smith", avatar: "https://unsplash.com", math: 89, advAlgebra: 91, statistics: 86 },
    { id: "STU-2023-201", name: "Ethan Nguyen", avatar: "https://unsplash.com", math: 74, advAlgebra: 76, statistics: 72 },
  ]
};

export default function Unit3Quadratic({ students = [], handleScoreChange, calculateGrade }) {
  return (
    <tbody className="divide-y divide-slate-100">
      {students.map((student) => {
        const totalSum = student.math + student.advAlgebra + student.statistics;
        const grade = calculateGrade(totalSum / 3);

        return (
          <tr key={student.id} className="hover:bg-slate-50/30 transition-colors group">
            <td className="py-4 px-8 flex items-center gap-4">
              <img src={student.avatar} alt={student.name} className="w-10 h-10 rounded-full object-cover bg-slate-100" />
              <div>
                <div className="text-sm font-bold text-slate-800 tracking-tight">{student.name}</div>
                <div className="text-[10px] font-semibold text-slate-400 mt-0.5">{student.id}</div>
              </div>
            </td>
            {['math', 'advAlgebra', 'statistics'].map((subj) => (
              <td key={subj} className="py-4 px-4">
                <input 
                  type="number" 
                  value={student[subj]} 
                  min="0" max="100"
                  onChange={(e) => handleScoreChange(student.id, subj, e.target.value)}
                  className="w-16 mx-auto block text-center py-2 bg-slate-50 group-hover:bg-white border border-slate-100 group-hover:border-slate-200 rounded-xl text-xs font-bold text-[#4F39F6] transition-all focus:outline-none focus:ring-2 focus:ring-[#4F39F6]/20 focus:border-[#4F39F6]"
                />
              </td>
            ))}
            <td className="py-4 px-8 text-right">
              <div className="flex items-center justify-end gap-6">
                <span className={`text-xs font-black tracking-wide ${grade.color}`}>{grade.text}</span>
                <span className="text-xs font-bold text-slate-700 bg-slate-100/80 px-3 py-1.5 rounded-lg border border-slate-200/40 min-w-[76px] text-center">
                  {totalSum}/300
                </span>
              </div>
            </td>
          </tr>
        );
      })}
    </tbody>
  );
}
