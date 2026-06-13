import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';

const timelineAttendanceData = [
  { name: 'Aug', Students: 88, Staff: 90 }, { name: 'Sep', Students: 85, Staff: 88 },
  { name: 'Oct', Students: 90, Staff: 92 }, { name: 'Nov', Students: 82, Staff: 86 },
  { name: 'Dec', Students: 78, Staff: 84 }, { name: 'Jan', Students: 91, Staff: 93 },
  { name: 'Feb', Students: 87, Staff: 89 }, { name: 'Mar', Students: 85, Staff: 88 },
  { name: 'Apr', Students: 83, Staff: 86 }
];

const breakdownAttendanceData = [
  { name: 'Present', value: 75, color: '#6366f1' }, { name: 'Absent', value: 12, color: '#f87171' },
  { name: 'Late', value: 8, color: '#38bdf8' }, { name: 'Excuse', value: 5, color: '#fbbf24' }
];

const classAttendanceRateData = [
  { name: 'Grade 3', Attendance: 94 }, { name: 'Grade 4', Attendance: 88 },
  { name: 'Grade 5', Attendance: 92 }, { name: 'Grade 6', Attendance: 90 },
  { name: 'Grade 7', Attendance: 82 }, { name: 'Grade 8', Attendance: 95 }
];

const weeklyAttendanceDistribution = [
  { name: 'Mon', Present: 48 }, { name: 'Tue', Present: 92 }, { name: 'Wed', Present: 88 },
  { name: 'Thu', Present: 95 }, { name: 'Fri', Present: 90 }, { name: 'Sat', Present: 20 },
  { name: 'Sun', Present: 0 }
];

export default function AttendanceAnalysisTab() {
  return (
    <div className="space-y-6 animate-fadeIn">
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <MetricCard icon="bi-people text-indigo-600 bg-indigo-50" title="91.2%" label="Overall Attendance" subLabel="1.5% vs last month" subLabelColor="text-emerald-500" />
        <MetricCard icon="bi-check2-circle text-blue-600 bg-blue-50" title="75%" label="Present Rate" subLabel="Avg across all classes" subLabelColor="text-slate-400" />
        <MetricCard icon="bi-x-circle text-rose-600 bg-rose-50" title="12%" label="Absent Rate" subLabel="0.8% vs last month" subLabelColor="text-rose-400" />
        <MetricCard icon="bi-clock text-purple-600 bg-purple-50" title="8%" label="Late Arrivals" subLabel="Flagged this term" subLabelColor="text-amber-500" />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-base font-extrabold text-slate-900 mb-6">Monthly Attendance Students vs Staff</h3>
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineAttendanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} fontWeight={600} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} fontWeight={600} tickLine={false} />
                <Tooltip />
                <Legend verticalAlign="top" align="right" iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '11px', top: -30 }} />
                <Area type="monotone" dataKey="Students" stroke="#c084fc" fillOpacity={0.1} fill="#c084fc" strokeWidth={2} />
                <Area type="monotone" dataKey="Staff" stroke="#818cf8" fillOpacity={0.04} fill="#818cf8" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <h3 className="text-base font-extrabold text-slate-900 mb-2">Attendance breakdown</h3>
          <div className="w-full h-44 flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={breakdownAttendanceData} cx="50%" cy="50%" innerRadius={55} outerRadius={68} dataKey="value">
                  {breakdownAttendanceData.map((entry, idx) => <Cell key={`cell-${idx}`} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute text-center"><span className="text-2xl font-black text-slate-900">100</span></div>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11px] font-bold text-slate-500 pt-2">
            {breakdownAttendanceData.map((item, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="truncate">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-base font-extrabold text-slate-900 mb-6">Attendance Rate by class</h3>
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classAttendanceRateData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} fontWeight={600} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} fontWeight={600} tickLine={false} />
                <Tooltip />
                <Bar dataKey="Attendance" fill="#adfae3" radius={[4, 4, 0, 0]} maxBarSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-base font-extrabold text-slate-900 mb-6">Weekly Attendance distribution</h3>
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyAttendanceDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} fontWeight={600} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} fontWeight={600} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="linear" dataKey="Present" stroke="#6366f1" fillOpacity={0.7} fill="#818cf8" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
}

function MetricCard({ icon, title, label, subLabel, subLabelColor }) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 relative overflow-hidden">
      <div className={`h-11 w-11 rounded-xl border flex items-center justify-center text-lg shrink-0 ${icon.split(' ').slice(1).join(' ')}`}>
        <i className={`bi ${icon.split(' ')[0]}`}></i>
      </div>
      <div>
        <h2 className="text-xl font-black text-slate-900 leading-none">{title}</h2>
        <p className="text-xs font-bold text-slate-400 mt-1.5 leading-none">{label}</p>
        <p className={`text-[11px] font-semibold mt-1 leading-none ${subLabelColor}`}>{subLabel}</p>
      </div>
    </div>
  );
}

function CustomTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-slate-100 shadow-xl rounded-2xl text-center">
        <p className="text-xs font-black text-slate-900">{payload.payload.name}</p>
        <p className="text-xs font-bold text-indigo-600 mt-0.5">Present : {payload.value}</p>
      </div>
    );
  }
  return null;
}
