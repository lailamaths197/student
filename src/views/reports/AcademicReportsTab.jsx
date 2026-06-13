import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const subjectPerformanceData = [
  { name: 'Maths', Avg: 78 }, { name: 'English', Avg: 72 }, { name: 'History', Avg: 65 },
  { name: 'Arts', Avg: 88 }, { name: 'PE', Avg: 92 }, { name: 'Science', Avg: 82 }
];

const passFailRateData = [
  { name: 'Grade 3', Pass: 95, Fail: 5 }, { name: 'Grade 4', Pass: 90, Fail: 10 },
  { name: 'Grade 5', Pass: 92, Fail: 8 }, { name: 'Grade 6', Pass: 88, Fail: 12 },
  { name: 'Grade 7', Pass: 85, Fail: 15 }, { name: 'Grade 8', Pass: 91, Fail: 9 }
];

export default function AcademicReportsTab() {
  return (
    <div className="space-y-6 animate-fadeIn">
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <MetricCard icon="bi-mortarboard-fill text-blue-600 bg-blue-50" title="81.2%" label="Overall Average" subLabel="2.3% Increased vs last term" subLabelColor="text-emerald-500" />
        <MetricCard icon="bi-check-circle text-blue-600 bg-blue-50" title="92.6%" label="Pass Rate" subLabel="1.8% Increased vs last term" subLabelColor="text-emerald-500" />
        <MetricCard icon="bi-trophy text-blue-600 bg-blue-50" title="Olivia W." label="Top Score" subLabel="Avg 96.4%" subLabelColor="text-slate-400" />
        <MetricCard icon="bi-exclamation-triangle text-blue-600 bg-blue-50" title="14" label="Risk students" subLabel="Below 60% avg" subLabelColor="text-rose-500" />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-base font-extrabold text-slate-900 mb-6">Subject Wise Average performance</h3>
          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectPerformanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} fontWeight={600} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} fontWeight={600} tickLine={false} />
                <Tooltip />
                <Legend verticalAlign="bottom" iconType="square" iconSize={10} wrapperStyle={{ fontSize: '11px', paddingTop: '15px' }} />
                <Bar dataKey="Avg" fill="#818cf8" radius={[4, 4, 0, 0]} maxBarSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-base font-extrabold text-slate-900 mb-6">Pass/Fail rate by grade</h3>
          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={passFailRateData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} fontWeight={600} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} fontWeight={600} tickLine={false} />
                <Tooltip />
                <Legend verticalAlign="bottom" iconType="square" iconSize={10} wrapperStyle={{ fontSize: '11px', paddingTop: '15px' }} />
                <Bar dataKey="Pass" stackId="a" fill="#818cf8" maxBarSize={32} />
                <Bar dataKey="Fail" stackId="a" fill="#fca5a5" radius={[4, 4, 0, 0]} maxBarSize={32} />
              </BarChart>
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
