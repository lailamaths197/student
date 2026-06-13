import React, { useState, useEffect } from 'react';

export default function EditFeeModal({ isOpen, onClose, feeData, onSave }) {
  const [formData, setFormData] = useState({ name: '', amount: '', frequency: 'Annual', grade: '' });

  useEffect(() => {
    if (feeData) setFormData({ name: feeData.name, amount: feeData.amount, frequency: feeData.frequency, grade: feeData.grade });
  }, [feeData]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ id: feeData.id, ...formData });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-6 md:p-8 w-full max-w-lg border border-slate-100 shadow-2xl animate-scaleIn">
        <div className="flex justify-between items-center mb-6 border-b border-slate-50 pb-2">
          <div>
            <h3 className="text-lg font-black text-slate-900">Edit Fee Structure</h3>
            <p className="text-xs font-bold text-slate-400 uppercase mt-0.5">Fee Category Name</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-lg"><i className="bi bi-x-lg"></i></button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200/50 text-sm font-bold text-slate-700 mb-2">
            {formData.name}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-800">Amount</label>
              <input type="text" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} className="w-full border border-slate-200 rounded-xl p-3 text-sm font-semibold bg-slate-50/50 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-800">Frequency</label>
              <input type="text" value={formData.frequency} onChange={e => setFormData({...formData, frequency: e.target.value})} className="w-full border border-slate-200 rounded-xl p-3 text-sm font-semibold bg-slate-50/50 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-800">Grade Applicability</label>
            <input type="text" value={formData.grade} onChange={e => setFormData({...formData, grade: e.target.value})} className="w-full border border-slate-200 rounded-xl p-3 text-sm font-semibold bg-slate-50/50 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition" />
          </div>

          <div className="flex gap-3 justify-end pt-4 border-t border-slate-50">
            <button type="button" onClick={onClose} className="px-5 py-2.5 border border-slate-200 hover:bg-slate-50 rounded-xl text-sm font-bold text-slate-600 transition shadow-sm">Cancel</button>
            <button type="submit" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold shadow-md shadow-indigo-100 transition">Update</button>
          </div>
        </form>
      </div>
    </div>
  );
}
