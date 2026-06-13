import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const monthlyCollectionData = [
  { name: 'Jan', Collection: 40 }, { name: 'Feb', Collection: 63 }, { name: 'Mar', Collection: 58 },
  { name: 'Apr', Collection: 42 }, { name: 'May', Collection: 88 }, { name: 'Jun', Collection: 45 },
  { name: 'July', Collection: 60 }, { name: 'Aug', Collection: 55 }, { name: 'Sep', Collection: 84 },
  { name: 'Oct', Collection: 64 }, { name: 'Nov', Collection: 64 }, { name: 'Dec', Collection: 78 }
];

const feeCategoryData = [
  { name: 'Tuition', value: 60, color: '#6366f1' }, { name: 'Transport', value: 15, color: '#f87171' },
  { name: 'Activity', value: 12, color: '#38bdf8' }, { name: 'Library', value: 8, color: '#fbbf24' },
  { name: 'Other', value: 5, color: '#a855f7' }
];

export default function FinancialReportsTab() {
  return (
    <div className="space-y-6 animate-fadeIn">
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-2xl border-l-4 border-emerald-500 border-y border-r border-slate-100 shadow-sm flex items-center gap-4">
          <div className="h-11 w-11 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 text-lg"><i className="bi bi-currency-dollar"></i></div>
          <div><h2 className="text-xl font-black text-slate-900 leading-none">$525k</h2><p className="text-xs font-bold text-slate-400 mt-1.5 leading-none">Total Collected</p><p className="text-[11px] font-semibold text-emerald-500 mt-1 leading-none">8.2% vs last year</p></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border-l-4 border-amber-500 border-y border-r border-slate-100 shadow-sm flex items-center gap-4">
          <div className="h-11 w-11 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 text-lg"><i className="bi bi-info-circle"></i></div>
          <div><h2 className="text-xl font-black text-slate-900 leading-none">$48k</h2><p className="text-xs font-bold text-slate-400 mt-1.5 leading-none">Pending dues</p><p className="text-[11px] font-semibold text-slate-400 mt-1 leading-none">24 students</p></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border-l-4 border-rose-500 border-y border-r border-slate-100 shadow-sm flex items-center gap-4">
          <div className="h-11 w-11 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600 text-lg"><i className="bi bi-graph-down"></i></div>
          <div><h2 className="text-xl font-black text-slate-900 leading-none">$25k</h2><p className="text-xs font-bold text-slate-400 mt-1.5 leading-none">Overdue Amounts</p><p className="text-[11px] font-semibold text-rose-500 mt-1 leading-none">12 Overdue</p></div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-base font-extrabold text-slate-900 mb-6">Monthly collection Fee 2026</h3>
          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyCollectionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} fontWeight={600} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} fontWeight={600} tickLine={false} />
                <Tooltip />
                <Bar dataKey="Collection" fill="#a5b4fc" radius={[4, 4, 0, 0]} maxBarSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <h3 className="text-base font-extrabold text-slate-900 mb-4">Fee by Category</h3>
          <div className="w-full h-52 flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={feeCategoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={70} paddingAngle={3} dataKey="value">
                  {feeCategoryData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 px-2 pb-2">
            {feeCategoryData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs font-semibold text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span>{item.name}</span>
                </div>
                <span className="text-slate-400">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
