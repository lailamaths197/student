import React, { useState } from 'react';

export default function AddExamModal({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({ title: '', status: 'Scheduled', date: '', meta: 'Grade 5 . Mathematics' });
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.date) {
      setError('Please complete all mandatory field entries.');
      return;
    }
    onSave({
      id: `ex-${Date.now()}`,
      ...formData,
      metric: '',
      students: []
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-6 w-full max-w-md border border-slate-100 shadow-2xl">
        <div className="flex justify-between items-center mb-4 border-b border-slate-50 pb-2">
          <h3 className="text-lg font-black text-slate-900">Create New Assessment</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><i className="bi bi-x-lg"></i></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-xs text-rose-500 font-bold"><i className="bi bi-exclamation-circle mr-1"></i>{error}</p>}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Assessment Title</label>
            <input type="text" placeholder="eg. English Writing Assessment" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="border border-slate-200 rounded-xl p-2.5 text-sm bg-slate-50/50" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Target Grade & Subject Metadata</label>
            <input type="text" placeholder="eg. Grade 6 . English" value={formData.meta} onChange={e => setFormData({...formData, meta: e.target.value})} className="border border-slate-200 rounded-xl p-2.5 text-sm bg-slate-50/50" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Date/Timeline</label>
              <input type="text" placeholder="eg. April 16 2026" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="border border-slate-200 rounded-xl p-2.5 text-sm bg-slate-50/50" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Initial Status</label>
              <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="border border-slate-200 rounded-xl p-2.5 text-sm bg-slate-50/50">
                <option value="Planning">Planning</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Upcoming">Upcoming</option>
              </select>
            </div>
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-600">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-sm shadow-blue-200">Create Assessment</button>
          </div>
        </form>
      </div>
    </div>
  );
}
