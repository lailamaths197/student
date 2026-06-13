import React, { useState } from 'react';

export default function AddSubjectModal({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({ name: '', code: '', teacher: '', hours: '5h', grade: 'Grade 5' });
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.code || !formData.teacher) {
      setError('Please complete all mandatory field entries.');
      return;
    }
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-6 w-full max-w-md border border-slate-100 shadow-2xl">
        <div className="flex justify-between items-center mb-4 border-b border-slate-50 pb-2">
          <h3 className="text-lg font-black text-slate-900">Add New Subject</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><i className="bi bi-x-lg"></i></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-xs text-rose-500 font-bold"><i className="bi bi-exclamation-circle mr-1"></i>{error}</p>}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Subject Name</label>
            <input type="text" placeholder="eg. Mathematics" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="border border-slate-200 rounded-xl p-2.5 text-sm bg-slate-50/50" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Subject Code</label>
              <input type="text" placeholder="eg. MATH101" value={formData.code} onChange={e => setFormData({...formData, code: e.target.value})} className="border border-slate-200 rounded-xl p-2.5 text-sm bg-slate-50/50" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Hours/Week</label>
              <input type="text" placeholder="eg. 5h" value={formData.hours} onChange={e => setFormData({...formData, hours: e.target.value})} className="border border-slate-200 rounded-xl p-2.5 text-sm bg-slate-50/50" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Assigned Teacher</label>
              <input type="text" placeholder="Teacher Name" value={formData.teacher} onChange={e => setFormData({...formData, teacher: e.target.value})} className="border border-slate-200 rounded-xl p-2.5 text-sm bg-slate-50/50" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Target Grade</label>
              <select value={formData.grade} onChange={e => setFormData({...formData, grade: e.target.value})} className="border border-slate-200 rounded-xl p-2.5 text-sm bg-slate-50/50">
                {['Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8'].map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-600">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-sm shadow-blue-200">Save Subject</button>
          </div>
        </form>
      </div>
    </div>
  );
}
