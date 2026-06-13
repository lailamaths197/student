import React, { useState } from 'react';

export default function AddClassModal({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({ grade: 'Grade 5', section: '', room: '', teacher: '', schedule: 'Mon - Fri 8:00-15:00' });
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.section || !formData.room || !formData.teacher) {
      setError('Please complete all mandatory field entries.');
      return;
    }
    onSave({
      id: `cls-${Date.now()}`,
      ...formData,
      studentsCount: 0,
      badgeColor: 'bg-indigo-600'
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-6 w-full max-w-md border border-slate-100 shadow-2xl">
        <div className="flex justify-between items-center mb-4 border-b border-slate-50 pb-2">
          <h3 className="text-lg font-black text-slate-900">Add New Class</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><i className="bi bi-x-lg"></i></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-xs text-rose-500 font-bold"><i className="bi bi-exclamation-circle mr-1"></i>{error}</p>}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Grade</label>
            <select value={formData.grade} onChange={e => setFormData({...formData, grade: e.target.value})} className="border border-slate-200 rounded-xl p-2.5 text-sm bg-slate-50/50">
              {['Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8'].map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Section</label>
              <input type="text" placeholder="eg. A" value={formData.section} onChange={e => setFormData({...formData, section: e.target.value})} className="border border-slate-200 rounded-xl p-2.5 text-sm bg-slate-50/50" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Room</label>
              <input type="text" placeholder="eg. Room 101" value={formData.room} onChange={e => setFormData({...formData, room: e.target.value})} className="border border-slate-200 rounded-xl p-2.5 text-sm bg-slate-50/50" />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Class Teacher</label>
            <input type="text" placeholder="Teacher Name" value={formData.teacher} onChange={e => setFormData({...formData, teacher: e.target.value})} className="border border-slate-200 rounded-xl p-2.5 text-sm bg-slate-50/50" />
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-600">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-sm shadow-blue-200">Save Class</button>
          </div>
        </form>
      </div>
    </div>
  );
}
