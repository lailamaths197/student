import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from 'recharts';

const attendanceRateData = [{ name: 'W1', value: 85 }, { name: 'W2', value: 88 }, { name: 'W3', value: 82 }, { name: 'W4', value: 91 }, { name: 'W5', value: 89 }];
const performanceData = [
  { name: 'S1', Avg: 72, Top: 88 },
  { name: 'S2', Avg: 75, Top: 90 },
  { name: 'S3', Avg: 68, Top: 85 },
  { name: 'S4', Avg: 78, Top: 92 },
  { name: 'S5', Avg: 80, Top: 95 }
];

export default function TeacherDashboardView() {
  return (
    <div className="space-y-6">
      {/* Welcome Message banner matching Image 2 */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Welcome Back, Sarah!</h1>
        <p className="text-sm text-slate-500">Here's what's happening in your classes today - Saturday April 11</p>
      </div>

      {/* HORIZONTAL STATS CARDS METRIC BLOCK */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <MiniMetricCard label="Total Classes" value="4" subText="This Semester" color="border-l-indigo-500" icon="📘" />
        <MiniMetricCard label="Total Students" value="15" subText="vs last semester" color="border-l-purple-500" icon="👥" />
        <MiniMetricCard label="Avg Attendance" value="86%" subText="vs last month" color="border-l-teal-500" icon="📊" />
        <MiniMetricCard label="Pending Tasks" value="3" subText="vs Yesterday" color="border-l-amber-500" icon="⚡" />
      </div>

      {/* PERFORMANCE AND ATTENDANCE CHARTS LAYER */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Wave Chart View */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800">Attendance overview</h3>
          <p className="text-xs text-slate-400 mb-4">Monthly attendance rate %</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attendanceRateData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 100]} />
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#6366f1" fill="#e0e7ff" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Multi-Bar Performance comparison node map */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800">Student Performance</h3>
          <p className="text-xs text-slate-400 mb-4">Avg vs Top Performers</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip />
                <Bar dataKey="Avg" fill="#93c5fd" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Top" fill="#fca5a5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniMetricCard({ label, value, subText, color, icon }) {
  return (
    <div className={`bg-white p-4 rounded-xl border-l-4 ${color} shadow-sm flex items-center justify-between`}>
      <div>
        <p className="text-xs text-slate-400 font-medium">{label}</p>
        <h3 className="text-xl font-bold text-slate-900 mt-1">{value}</h3>
        <p className="text-[10px] text-slate-400 mt-0.5">{subText}</p>
      </div>
      <span className="text-lg bg-slate-50 p-2 rounded-lg">{icon}</span>
    </div>
  );
}
