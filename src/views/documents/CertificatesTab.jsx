import React from 'react';

const MOCK_CERTIFICATE_CARDS = [
  { id: 'cert-1', type: 'Merit', student: 'Emily Brown', date: '2026-03-15', icon: 'bi-trophy text-amber-500 bg-amber-50 border-amber-100' },
  { id: 'cert-2', type: 'Completion', student: 'Liam Smith', date: '2026-03-15', icon: 'bi-journal-check text-blue-500 bg-blue-50 border-blue-100' },
  { id: 'cert-3', type: 'Attendance', student: 'Naoh Johnson', date: '2026-03-15', icon: 'bi-shield-check text-emerald-500 bg-emerald-50 border-emerald-100' } // Preserved typo coordinate name strings from screenshot
];

export default function CertificatesTab({ query }) {
  const filtered = MOCK_CERTIFICATE_CARDS.filter(c => 
    c.student.toLowerCase().includes(query.toLowerCase()) || c.type.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
      {filtered.length > 0 ? (
        filtered.map((cert) => (
          <div key={cert.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between items-center text-center group hover:shadow-md transition duration-300 relative overflow-hidden">
            
            {/* Visual Icon Badge component wrapper look */}
            <div className={`h-14 w-14 rounded-2xl border flex items-center justify-center text-2xl mb-4 ${cert.icon.split(' ').slice(1).join(' ')}`}>
              <i className={`bi ${cert.icon.split(' ')[0]}`}></i>
            </div>

            <div className="mb-6">
              <span className="text-xs font-bold text-amber-600 tracking-wide bg-amber-50 px-2 py-0.5 rounded uppercase border border-amber-100 leading-none">
                {cert.type}
              </span>
              <h3 className="text-lg font-extrabold text-slate-800 mt-3 leading-tight">{cert.type} Certificate</h3>
              <p className="text-xs font-bold text-slate-900 mt-1 capitalize">{cert.student}</p>
              <p className="text-[11px] font-semibold text-slate-400 mt-0.5">Issued: {cert.date}</p>
            </div>

            {/* Core functional button trigger link click wireup */}
            <button 
              onClick={() => alert(`Triggering secure PDF packaging and download stream for Certificate verification ID: ${cert.id}`)}
              className="w-full py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <i className="bi bi-download text-sm"></i> Download Certificate
            </button>

            {/* Left strip active indicator highlight border */}
            <div className="absolute top-0 bottom-0 left-0 w-1 bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        ))
      ) : (
        <div className="col-span-full bg-white rounded-3xl border border-dashed border-slate-200 text-center py-16 text-slate-400 font-medium">
          No cataloged certification artifacts found matching this search item.
        </div>
      )}
    </div>
  );
}
