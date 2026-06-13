import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from 'recharts';

const attendanceData = [{ name: 'Mon', value: 50 }, { name: 'Tue', value: 55 }, { name: 'Wed', value: 75 }, { name: 'Thu', value: 65 }, { name: 'Fri', value: 80 }, { name: 'Sat', value: 60 }, { name: 'Sun', value: 90 }];
const feeData = [{ name: 'Jan', value: 40 }, { name: 'Feb', value: 65 }, { name: 'Mar', value: 60 }, { name: 'Apr', value: 45 }, { name: 'May', value: 90 }, { name: 'Jun', value: 50 }];

export default function AdminDashboardView() {
  return (
    <div className="space-y-6">
      {/* Title Subheader Bar */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Dashboard</h1>
        <p className="text-sm text-slate-500">Welcome Back, <span className="font-medium text-slate-700">Elena</span>. Here's what's happening today.</p>
      </div>

      {/* METRIC MATRIX GRID CONTAINER */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <StatCard iconClass="bi bi-person-video3 text-indigo-600" value="1,250" label="Total Students" subLabel="Enrolled this year" change="+3.5%" />
        <StatCard iconClass="bi bi-shield-person text-purple-600" value="85" label="Total Staff" subLabel="Active employees" change="+1.2%" />
        <StatCard iconClass="bi bi-journal-bookmark text-sky-600" value="48" label="Total Classes" subLabel="Across all grades" change="+0.8%" />
        <StatCard iconClass="bi bi-currency-rupee text-emerald-600" value="152k" label="Total Revenue" subLabel="Collected this term" change="+5.1%" />
      </div>

      {/* CHARTS LAYER */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-4">Attendance overview</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} tickFormatter={(v) => `${v}%`} />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#4f46e5" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-4">Fee collection</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={feeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
                <Tooltip />
                <Bar dataKey="value" fill="#818cf8" radius={[4, 4, 0, 0]} maxBarSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* LOWER TABLES AND RECENT FEEDS FOOTER SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-4">Recent Activity</h3>
          <div className="flex gap-3 items-start">
            <div className="p-2 rounded-full bg-teal-50 text-teal-600 h-9 w-9 flex items-center justify-center">📌</div>
            <div>
              <h4 className="text-xs font-semibold text-slate-800">Liam smith admitted to Grade 5</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">Admin Elena • 3 mins ago</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-4">Alerts</h3>
          <div className="p-3 bg-slate-50 rounded-xl flex gap-3">
            <span className="text-indigo-600">🔔</span>
            <div>
              <h4 className="text-xs font-bold text-slate-800">New Admission Request</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">Submitted for Grade 5</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-4">Pending Approvals</h3>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-xs font-bold text-slate-900">Sarah Connor</h4>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-50 text-orange-600">Leave</span>
            </div>
            <p className="text-[11px] text-slate-500 mb-3">Medical leave request for 3 days</p>
            <div className="grid grid-cols-2 gap-2">
              <button className="py-1.5 bg-emerald-600 text-white font-bold text-xs rounded-lg">Approve</button>
              <button className="py-1.5 bg-white text-rose-600 border border-rose-200 font-bold text-xs rounded-lg">Reject</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ iconClass, value, label, subLabel, change }) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
      <div className="flex justify-between items-start mb-3">
        <div className="p-2 bg-slate-50 rounded-xl border border-slate-100 w-10 h-10 flex items-center justify-center">
          <i className={`${iconClass} text-xl`}></i>
        </div>
        <span className="text-xs font-bold text-emerald-500 bg-emerald-50 px-1.5 py-0.5 rounded-md">{change}</span>
      </div>
      <div>
        <h2 className="text-2xl font-bold text-slate-950 mb-0.5">{value}</h2>
        <p className="text-xs font-semibold text-slate-800">{label}</p>
        <p className="text-[11px] text-slate-400">{subLabel}</p>
      </div>
    </div>
  );
}
