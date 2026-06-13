import React, { useState } from 'react';

export default function AddAnnouncementModal({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({ title: '', audience: 'Everyone', priority: 'Medium', content: '', publishTime: 'now' });
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) {
      setError("Please input an announcement title and descriptive message content.");
      return;
    }
    
    // Maps dynamic style priority payloads to inject cleanly into dataset list 
    onSave({
      id: `ann-${Date.now()}`,
      title: formData.title,
      priority: formData.priority,
      priorityColor: formData.priority === 'High' ? 'bg-rose-50 text-rose-600 border-rose-100' : formData.priority === 'Medium' ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-blue-50 text-blue-600 border-blue-100',
      borderColor: formData.priority === 'High' ? 'border-l-rose-500' : formData.priority === 'Medium' ? 'border-l-amber-500' : 'border-l-blue-500',
      content: formData.content,
      audience: formData.audience,
      date: new Date().toISOString().split('T')[0],
      author: 'Sarah Johnson',
      expiry: ''
    });
    setFormData({ title: '', audience: 'Everyone', priority: 'Medium', content: '', publishTime: 'now' });
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-6 md:p-8 w-full max-w-lg border border-slate-100 shadow-2xl animate-scaleIn max-h-[92vh] overflow-y-auto custom-scrollbar">
        <div className="flex justify-between items-center mb-5 border-b border-slate-50 pb-2">
          <h3 className="text-lg font-black text-slate-900">Add Announcement</h3> {/* Maintained matching header design text strings parameters from Figma blueprint */}
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><i className="bi bi-x-lg"></i></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-xs text-rose-500 font-bold"><i className="bi bi-exclamation-circle mr-1"></i>{error}</p>}
          
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Title</label>
            <input type="text" placeholder="Eg sports day" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm bg-slate-50/50 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Target Audience</label>
              <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                <i className="bi bi-calendar-event text-slate-400 mr-2"></i>
                <select value={formData.audience} onChange={e => setFormData({...formData, audience: e.target.value})} className="bg-transparent text-xs font-bold text-slate-700 focus:outline-none cursor-pointer w-full">
                  <option value="Everyone">Everyone</option>
                  <option value="Student">Student</option>
                  <option value="Parent, Staff">Parent, Staff</option>
                </select>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Priortiy</label> {/* Kept unique spelling parameter from screen prototype layout */}
              <input type="text" placeholder="Medium, high......" value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-bold bg-slate-50/50 text-slate-800 focus:bg-white focus:outline-none" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Content</label>
            <textarea rows={4} placeholder="Write your announcement content here..." value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm bg-slate-50/50 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none" />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Publish Time</label>
            <div className="grid grid-cols-2 gap-3 text-xs font-bold">
              <button type="button" onClick={() => setFormData({...formData, publishTime: 'now'})} className={`py-2 px-4 rounded-xl border text-center cursor-pointer transition ${formData.publishTime === 'now' ? 'bg-slate-50 border-slate-300 text-slate-800 font-extrabold' : 'bg-white border-slate-100 text-slate-400'}`}>Publish Now</button>
              <button type="button" onClick={() => setFormData({...formData, publishTime: 'schedule'})} className={`py-2 px-4 rounded-xl border text-center cursor-pointer transition flex items-center justify-center gap-2 ${formData.publishTime === 'schedule' ? 'bg-slate-50 border-slate-300 text-slate-800 font-extrabold' : 'bg-white border-slate-100 text-slate-400'}`}><span>Schedule</span><i className="bi bi-calendar3"></i></button>
            </div>
          </div>

          <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
            <button type="button" onClick={onClose} className="px-5 py-2 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-600 shadow-sm transition">Cancel</button>
            <button type="submit" className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-100 transition">Publish</button>
          </div>
        </form>
      </div>
    </div>
  );
}
