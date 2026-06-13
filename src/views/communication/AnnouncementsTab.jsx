import React from 'react';

// FULL 6-CARD DATASET FROM THE FIGMA PROTOTYPE ROSTER
const FIGMA_ANNOUNCEMENTS_LIST = [
  {
    id: 'ann-1',
    title: 'Annual sports Day 2026',
    priority: 'High',
    priorityColor: 'bg-rose-50 text-rose-600 border-rose-100',
    borderColor: 'border-l-rose-500',
    content: 'We are excited to announce our annual sports day on April 25th,. All students are encouraged to participate in atleast one event. Practice Sessions start from Monday.',
    audience: 'Everyone',
    date: '2026-04-10',
    author: 'principal Johnson',
    expiry: '2026-04-25'
  },
  {
    id: 'ann-2',
    title: 'Parent teacher conference schedula',
    priority: 'Medium',
    priorityColor: 'bg-amber-50 text-amber-600 border-amber-100',
    borderColor: 'border-l-amber-500',
    content: 'The parent teacher conference is scheduled for April 20th.. Please book your slot via the parent portal. Sessions run from 9AM to 5PM.',
    audience: 'Parent, Staff',
    date: '2026-04-08',
    author: 'Admin office',
    expiry: ''
  },
  {
    id: 'ann-3',
    title: 'Library Book Return Reminder',
    priority: 'Low',
    priorityColor: 'bg-blue-50 text-blue-600 border-blue-100',
    borderColor: 'border-l-blue-500',
    content: 'The parent teacher conference is scheduled for April 20th.. Please book your slot via the parent portal. Sessions run from 9AM to 5PM.',
    audience: 'Student',
    date: '2026-04-08',
    author: 'Library staff',
    expiry: ''
  },
  {
    id: 'ann-4',
    title: 'Science Fair Registration open',
    priority: 'Medium',
    priorityColor: 'bg-amber-50 text-amber-600 border-amber-100',
    borderColor: 'border-l-amber-500',
    content: 'The parent teacher conference is scheduled for April 20th.. Please book your slot via the parent portal. Sessions run from 9AM to 5PM.',
    audience: 'Student',
    date: '2026-04-08',
    author: 'Science department',
    expiry: ''
  },
  {
    id: 'ann-5',
    title: 'School Fee Payment Due Date',
    priority: 'High',
    priorityColor: 'bg-rose-50 text-rose-600 border-rose-100',
    borderColor: 'border-l-rose-500',
    content: 'Term 2 school fee payments are due by next Friday. Please settle outstanding invoices via the online portal or visit the finance office to prevent late penalties.',
    audience: 'Parent',
    date: '2026-04-05',
    author: 'Accounts Office',
    expiry: '2026-04-15'
  },
  {
    id: 'ann-6',
    title: 'Upcoming Parent-Teacher Meeting',
    priority: 'Medium',
    priorityColor: 'bg-amber-50 text-amber-600 border-amber-100',
    borderColor: 'border-l-amber-500',
    content: 'The terminal progress review and parent-teacher meeting will be held on campus this weekend. Time slot distribution list has been sent to your registered email IDs.',
    audience: 'Everyone',
    date: '2026-04-04',
    author: 'Academic Council',
    expiry: ''
  }
];

export default function AnnouncementsTab({ announcementsList }) {
  // If the parent didn't pass a list or passed an incomplete state, fall back to our full list
  const displayList = announcementsList && announcementsList.length > 2 ? announcementsList : FIGMA_ANNOUNCEMENTS_LIST;

  return (
    <div className="space-y-4 animate-fadeIn">
      {displayList.map((ann) => (
        <div 
          key={ann.id} 
          className={`bg-white rounded-3xl border-l-4 ${ann.borderColor} border-y border-r border-slate-100 p-6 shadow-sm flex flex-col justify-between transition hover:shadow-md`}
        >
          {/* Header Row */}
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <h3 className="text-base font-bold text-slate-900 tracking-tight">{ann.title}</h3>
            <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border uppercase tracking-wider ${ann.priorityColor}`}>
              {ann.priority}
            </span>
            <span className="bg-indigo-600 text-white px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider">
              Published
            </span>
          </div>

          {/* Body Content */}
          <p className="text-sm text-slate-500 font-medium leading-relaxed mb-4 max-w-4xl">
            {ann.content}
          </p>

          {/* Footer Metadata Strip */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-400 border-t border-slate-100/60 pt-4">
            <span className="flex items-center gap-1">
              <i className="bi bi-person text-slate-400 text-sm"></i>
              <span className="text-slate-400/80 font-bold capitalize">{ann.audience}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <i className="bi bi-calendar3 text-slate-400"></i>
              <span className="font-mono text-slate-400/80">{ann.date}</span>
            </span>
            <span className="text-slate-400/80">By {ann.author}</span>
            {ann.expiry && (
              <span className="flex items-center gap-1.5 text-slate-400/70 ml-auto md:ml-0">
                <i className="bi bi-calendar-x"></i>
                <span>Expires {ann.expiry}</span>
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
