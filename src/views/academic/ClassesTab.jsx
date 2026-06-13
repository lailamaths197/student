import React from 'react';

export default function ClassesTab({ classesList, searchQuery, onDeleteClass }) {
  const filtered = classesList.filter(c => 
    `${c.grade} ${c.section} ${c.teacher} ${c.room}`.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filtered.length > 0 ? (
        filtered.map((item) => (
          <div key={item.id} className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm flex flex-col justify-between transition relative overflow-hidden group hover:shadow-md">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900">{item.grade} - Section {item.section}</h3>
                <p className="text-xs font-semibold text-slate-400 mt-1">{item.room}</p>
              </div>
              <div className="flex gap-2">
                <button className="text-slate-400 hover:text-indigo-600 p-1.5 hover:bg-slate-50 rounded-lg transition"><i className="bi bi-pencil"></i></button>
                <button onClick={() => onDeleteClass(item.id)} className="text-slate-400 hover:text-rose-600 p-1.5 hover:bg-rose-50 rounded-lg transition"><i className="bi bi-trash"></i></button>
              </div>
            </div>
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs font-bold text-slate-400"><i className="bi bi-people mr-1.5"></i>{item.studentsCount} Students</span>
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase ${item.badgeColor || 'bg-blue-600'}`}>{item.grade}</span>
            </div>
            <div className="border-t border-slate-50 pt-4 space-y-2 text-xs">
              <p><span className="text-slate-400 font-medium">Class Teacher: </span><span className="text-slate-700 font-bold">{item.teacher}</span></p>
              <p><span className="text-slate-400 font-medium">Schedule: </span><span className="text-slate-500 font-semibold">{item.schedule}</span></p>
            </div>
          </div>
        ))
      ) : (
        <div className="col-span-full bg-white rounded-3xl border border-dashed border-slate-200 text-center py-16 text-slate-400 font-medium">
          <i className="bi bi-journals text-4xl block mb-2 text-slate-300"></i>
          No matching academic classes or sections cataloged.
        </div>
      )}
    </div>
  );
}
