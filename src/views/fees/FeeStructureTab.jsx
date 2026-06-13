import React, { useState } from 'react';
import EditFeeModal from './modals/EditFeeModal';

const INITIAL_CATEGORIES = [
  { id: 'cat-1', name: 'Tuition Fee', grade: 'Grade 3-5', amount: '$5,200', frequency: 'Annual', frequencyBg: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
  { id: 'cat-2', name: 'Activity Fee', grade: 'Grade 3-8', amount: '$800', frequency: 'Annual', frequencyBg: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
  { id: 'cat-3', name: 'Transport Fee', grade: 'Grade 3-8', amount: '$1,200', frequency: 'Annual', frequencyBg: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
  { id: 'cat-4', name: 'Library Fee', grade: 'Grade 3-8', amount: '$400', frequency: 'Annual', frequencyBg: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
  { id: 'cat-5', name: 'Lab Fee', grade: 'Grade 6-8', amount: '$600', frequency: 'Annual', frequencyBg: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
  { id: 'cat-6', name: 'Sports Fee', grade: 'Grade 3-8', amount: '$350', frequency: 'Quarterly', frequencyBg: 'bg-purple-50 text-purple-600 border-purple-100' }
];

export default function FeeStructureTab() {
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [selectedFee, setSelectedFee] = useState(null);

  const handleUpdateFee = (updatedFee) => {
    setCategories(prev => prev.map(item => item.id === updatedFee.id ? { ...item, ...updatedFee } : item));
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Fee Categories</h2>
        <p className="text-sm text-slate-500 mt-0.5">Define and manage school fee categories</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((fee) => (
          <div key={fee.id} className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm flex flex-col justify-between transition hover:shadow-md relative">
            <div className="flex justify-between items-start mb-4">
              <div className="flex gap-3 items-center">
                <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl h-11 w-11 flex items-center justify-center shadow-sm">
                  <i className="bi bi-wallet2 text-lg"></i>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 leading-tight">{fee.name}</h3>
                  <p className="text-[11px] font-semibold text-slate-400 mt-0.5">{fee.grade}</p>
                </div>
              </div>
              <div className="flex gap-1">
                <button onClick={() => setSelectedFee(fee)} className="text-slate-400 hover:text-indigo-600 p-1.5 hover:bg-slate-50 rounded-lg transition">
                  <i className="bi bi-pencil-square text-base"></i>
                </button>
                <button className="text-slate-400 hover:text-rose-600 p-1.5 hover:bg-rose-50 rounded-lg transition">
                  <i className="bi bi-trash text-base"></i>
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4 pt-2 border-t border-slate-50">
              <span className="text-xl font-black text-slate-900">{fee.amount}</span>
              <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-extrabold border tracking-wide uppercase ${fee.frequencyBg}`}>
                {fee.frequency}
              </span>
            </div>
          </div>
        ))}
      </div>

      <EditFeeModal isOpen={!!selectedFee} onClose={() => setSelectedFee(null)} feeData={selectedFee} onSave={handleUpdateFee} />
    </div>
  );
}
