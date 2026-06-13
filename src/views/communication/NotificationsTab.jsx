import React from 'react';

const NOTIFICATIONS_DATA = {
  today: [
    { id: 'not-1', title: 'New Admission Request', desc: 'A new admission request has been submitted for Grade 5', time: '08.30AM', icon: 'bi-check-circle-fill text-blue-500 bg-blue-50 border-blue-100' },
    { id: 'not-2', title: 'Fee payment overdue', desc: '12 students have overdue fee payments.', time: '07.15AM', icon: 'bi-exclamation-circle-fill text-amber-500 bg-amber-50 border-amber-100' },
    { id: 'not-3', title: 'Attendance Alert', desc: 'Attendance below 75% for 5 students this week.', time: '09.00AM', icon: 'bi-exclamation-circle-fill text-amber-500 bg-amber-50 border-amber-100' }
  ],
  yesterday: [
    { id: 'not-4', title: 'System update', desc: 'A new admission request has been submitted for Grade 5', time: '08.30AM', icon: 'bi-info-circle-fill text-blue-500 bg-blue-50 border-blue-100' },
    { id: 'not-5', title: 'New exam schedule posted', desc: '12 students have overdue fee payments.', time: '07.15AM', icon: 'bi-info-circle-fill text-blue-500 bg-blue-50 border-blue-100' },
    { id: 'not-6', title: 'Grade 5A Attendance marked', desc: 'Attendance below 75% for 5 students this week.', time: '09.00AM', icon: 'bi-check-circle-fill text-emerald-500 bg-emerald-50 border-emerald-100' }
  ],
  earlier: [
    { id: 'not-7', title: 'Approval Request', desc: 'Sarah connor submitted a leave request', time: '08.30AM', icon: 'bi-info-circle-fill text-blue-500 bg-blue-50 border-blue-100' },
    { id: 'not-8', title: 'Student Fee payment Received', desc: 'Liam smith paid $5,200 tution fee for term 1', time: '07.15AM', icon: 'bi-check-circle-fill text-emerald-500 bg-emerald-50 border-emerald-100' }
  ]
};

export default function NotificationsTab() {
  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-6 animate-fadeIn">
      <NotificationSection label="Today" items={NOTIFICATIONS_DATA.today} />
      <NotificationSection label="Yesterday" items={NOTIFICATIONS_DATA.yesterday} />
      <NotificationSection label="Earlier" items={NOTIFICATIONS_DATA.earlier} />
    </div>
  );
}

function NotificationSection({ label, items }) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-black text-slate-800 tracking-wide mb-1 uppercase">{label}</h3>
      <div className="space-y-2.5">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between items-center p-3.5 bg-slate-50/40 rounded-2xl border border-slate-100 hover:bg-slate-50 transition">
            <div className="flex items-center gap-3.5">
              <div className={`h-10 w-10 rounded-xl border flex items-center justify-center text-base shrink-0 ${item.icon.split(' ').slice(1).join(' ')}`}>
                <i className={`bi ${item.icon.split(' ')[0]}`}></i>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 leading-tight">{item.title}</h4>
                <p className="text-xs text-slate-400 font-medium mt-0.5">{item.desc}</p>
              </div>
            </div>
            <span className="text-xs font-mono font-bold text-slate-500 tracking-tight whitespace-nowrap pl-4">
              {item.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
