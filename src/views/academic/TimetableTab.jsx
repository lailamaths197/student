import React from 'react';

const DAYS = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'];
const SCHEDULE = [
  {
    time: '08:00 AM 09:00 AM',
    slots: [
      { subject: 'Mathematics', teacher: 'Mr. Anderson', room: 'Room 101', color: 'bg-blue-50 border-blue-200 text-blue-700' },
      { subject: 'Physics', teacher: 'Dr. Banner', room: 'Lab 3', color: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
      { subject: 'English Lit.', teacher: 'Mrs. Smith', room: 'Room 205', color: 'bg-purple-50 border-purple-200 text-purple-700' },
      { subject: 'World History', teacher: 'Mr. Jones', room: 'Room 110', color: 'bg-orange-50 border-orange-200 text-orange-700' },
      { subject: 'Mathematics', teacher: 'Mr. Anderson', room: 'Room 101', color: 'bg-blue-50 border-blue-200 text-blue-700' },
    ]
  },
  {
    time: '09:00 AM 10:00 AM',
    slots: [
      { subject: 'English Lit.', teacher: 'Mrs. Smith', room: 'Room 205', color: 'bg-purple-50 border-purple-200 text-purple-700' },
      { subject: 'Physics', teacher: 'Dr. Banner', room: 'Lab 3', color: 'bg-rose-50 border-rose-200 text-rose-700', alert: 'Teacher overlap' },
      { subject: 'Biology', teacher: 'Dr. Stark', room: 'Lab 1', color: 'bg-teal-50 border-teal-200 text-teal-700' },
      { subject: 'Mathematics', teacher: 'Mr. Anderson', room: 'Room 101', color: 'bg-blue-50 border-blue-200 text-blue-700' },
      { subject: 'Geography', teacher: 'Mr. Jones', room: 'Room 105', color: 'bg-amber-50 border-amber-200 text-amber-700' },
    ]
  },
  { isBreak: true, time: '10:00 AM 10:30 AM', label: 'LUNCH BREAK' },
  {
    time: '10:30 AM 11:30 AM',
    slots: [
      { subject: 'Chemistry', teacher: 'Dr. Pym', room: 'Lab 2', color: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
      { subject: 'World History', teacher: 'Mr. Jones', room: 'Room 110', color: 'bg-orange-50 border-orange-200 text-orange-700' },
      { isButton: true },
      { subject: 'English Lit.', teacher: 'Mrs. Smith', room: 'Room 205', color: 'bg-purple-50 border-purple-200 text-purple-700' },
      { subject: 'Physics', teacher: 'Dr. Banner', room: 'Lab 3', color: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
    ]
  }
];

export default function TimetableTab() {
  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm overflow-x-auto">
      <div className="min-w-[850px] grid grid-cols-6 gap-4 text-center">
        <div className="text-[11px] font-bold text-slate-400 uppercase py-2">TIME</div>
        {DAYS.map(day => <div key={day} className="text-[11px] font-bold text-slate-400 uppercase py-2 tracking-wider">{day}</div>)}

        {SCHEDULE.map((row, rIdx) => (
          row.isBreak ? (
            <React.Fragment key={rIdx}>
              <div className="text-[11px] font-bold text-slate-400 flex flex-col justify-center">{row.time}</div>
              <div className="col-span-5 bg-slate-50 border border-dashed border-slate-200 rounded-2xl py-3 text-xs font-black text-slate-400 tracking-widest">{row.label}</div>
            </React.Fragment>
          ) : (
            <React.Fragment key={rIdx}>
              <div className="text-[11px] font-bold text-slate-400 flex flex-col justify-center text-left pl-2">
                <span>{row.time.split(' ')[0]} {row.time.split(' ')[1]}</span>
                <span>{row.time.split(' ')[2]} {row.time.split(' ')[3]}</span>
              </div>
              {row.slots.map((slot, sIdx) => (
                <div key={sIdx} className="h-24">
                  {slot.isButton ? (
                    <button className="w-full h-full border border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-slate-400 hover:bg-slate-50 transition text-xs font-bold gap-1 cursor-pointer">
                      <i className="bi bi-plus-lg text-sm"></i> Add Period
                    </button>
                  ) : (
                    <div className={`w-full h-full p-3 border rounded-2xl text-left flex flex-col justify-between relative group ${slot.color}`}>
                      <div>
                        <h4 className="font-extrabold text-xs leading-tight truncate">{slot.subject}</h4>
                        <p className="text-[10px] opacity-75 font-semibold mt-0.5"><i className="bi bi-person mr-1"></i>{slot.teacher}</p>
                      </div>
                      <p className="text-[10px] opacity-75 font-semibold"><i className="bi bi-geo-alt mr-1"></i>{slot.room}</p>
                      {slot.alert && (
                        <div className="absolute -bottom-2 left-3 right-3 bg-rose-100 border border-rose-200 rounded-md text-[9px] font-extrabold text-rose-600 px-1.5 py-0.5 shadow-sm flex items-center gap-1 z-10">
                          <i className="bi bi-exclamation-triangle-fill"></i> {slot.alert}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </React.Fragment>
          )
        ))}
      </div>
    </div>
  );
}
