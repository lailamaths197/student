import React from 'react';

export default function StudentRecordsTab({ documentsList, query, type, onDelete }) {
  const filtered = documentsList.filter(doc => {
    const isStudentRecord = doc.student !== 'Staff' && doc.student !== 'General';
    const matchesSearch = doc.title.toLowerCase().includes(query.toLowerCase()) || doc.student.toLowerCase().includes(query.toLowerCase());
    const matchesType = type === 'all' || doc.category.toLowerCase() === type.toLowerCase();
    return isStudentRecord && matchesSearch && matchesType;
  });

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden p-2 space-y-2 animate-fadeIn">
      {filtered.length > 0 ? (
        filtered.map((doc) => (
          <div key={doc.id} className="p-4 bg-slate-50/40 border border-slate-100/70 rounded-2xl flex items-center justify-between gap-4 transition hover:bg-slate-50">
            <div className="flex items-center gap-4 min-w-0">
              <div className={`h-11 w-11 rounded-xl border flex items-center justify-center text-xl shrink-0 ${doc.icon.split(' ').slice(1).join(' ')}`}>
                <i className={`bi ${doc.icon.split(' ')[0]}`}></i>
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-slate-900 text-sm leading-snug truncate">{doc.title}</h4>
                <p className="text-xs text-slate-400 font-semibold mt-1 flex flex-wrap gap-x-2 gap-y-0.5 capitalize">
                  <span>{doc.student}</span>&nbsp;·&nbsp;<span>{doc.date}</span>&nbsp;·&nbsp;<span className="font-mono text-[11px] font-medium">{doc.size}</span>&nbsp;·&nbsp;<span>By {doc.author}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold border tracking-wide uppercase ${doc.tagColor}`}>
                {doc.category}
              </span>
              <div className="flex gap-1.5 border-l border-slate-200 pl-4">
                <button onClick={() => alert(`Downloading Record Object: ${doc.id}`)} className="text-slate-400 hover:text-indigo-600 p-1.5 hover:bg-white rounded-lg transition"><i className="bi bi-download text-base"></i></button>
                <button onClick={() => onDelete(doc.id)} className="text-slate-400 hover:text-rose-600 p-1.5 hover:bg-rose-50 rounded-lg transition"><i className="bi bi-trash text-base"></i></button>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="text-center py-12 text-slate-400 font-medium">No specialized student record items found matching selection parameters.</div>
      )}
    </div>
  );
}
