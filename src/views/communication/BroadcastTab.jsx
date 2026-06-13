import React, { useState } from 'react';

export default function BroadcastTab() {
  const [channel, setChannel] = useState('email');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSendBroadcast = (e) => {
    e.preventDefault();
    if (!message.trim() || (channel === 'email' && !subject.trim())) {
      alert("Please complete the broadcast field configurations.");
      return;
    }
    alert(`Success! Broadcast communication packet dispatched via [${channel.toUpperCase()}] channel.`);
    setSubject('');
    setMessage('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start animate-fadeIn">
      
      {/* COMPONENT EDIT FORM WRAPPER ROW */}
      <form onSubmit={handleSendBroadcast} className="lg:col-span-2 bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
        <div>
          <h3 className="text-base font-black text-slate-900"><i className="bi bi-broadcast mr-2 text-indigo-600"></i>Send Broadcast</h3>
        </div>

        {/* Broadcast Channels Configuration Matrix Selector */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Broadcast channel</label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <ChannelCard active={channel === 'email'} onClick={() => setChannel('email')} icon="bi-envelope" title="Email" desc="Send rich HTML email to selected groups." />
            <ChannelCard active={channel === 'sms'} onClick={() => setChannel('sms')} icon="bi-chat-left-text" title="SMS" desc="Send SMS to registered phone numbers." />
            <ChannelCard active={channel === 'both'} onClick={() => setChannel('both')} icon="bi-phone-flip" title="Email & SMS" desc="Multi channel broadcast to maximum reach." />
          </div>
        </div>

        {/* Recipient Counter Visual Grid Tags Info Box */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Recipient Group</label>
          <div className="grid grid-cols-2 gap-3 text-xs font-bold text-slate-700">
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center"><span><i className="bi bi-people mr-2 text-slate-400"></i>All Students</span><span className="text-slate-400">512</span></div>
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center"><span><i className="bi bi-people-fill mr-2 text-slate-400"></i>All Parents</span><span className="text-slate-400">248</span></div>
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center"><span><i className="bi bi-person-badge mr-2 text-slate-400"></i>All Staff</span><span className="text-slate-400">47</span></div>
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center"><span><i className="bi bi-building mr-2 text-slate-400"></i>Specific class</span><span className="text-slate-400">32</span></div>
          </div>
        </div>

        {/* Conditional Field Render logic block */}
        {channel !== 'sms' && (
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Subject</label>
            <input type="text" value={subject} onChange={e => setSubject(e.target.value)} placeholder="Eg Term 2 Fee Reminder" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm bg-slate-50/40 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Message</label>
          <textarea rows={4} value={message} onChange={e => setMessage(e.target.value)} placeholder="Write your message........." className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm bg-slate-50/40 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none" />
        </div>

        <div className="flex justify-end pt-2">
          <button type="submit" className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-md flex items-center gap-2 cursor-pointer transition">
            <i className="bi bi-send-fill text-xs"></i> Send Broadcast
          </button>
        </div>
      </form>

      {/* RIGHT INSIGHTSTATS COLUMN CONTAINER */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-wide border-b border-slate-50 pb-2">Stats Broadcast</h3>
        
        <div className="flex items-center gap-4 bg-emerald-50/50 border border-emerald-100 p-4 rounded-2xl">
          <div className="h-11 w-11 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center text-lg shrink-0"><i className="bi bi-people-fill"></i></div>
          <div><h4 className="text-xl font-black text-slate-900 leading-none">512+</h4><p className="text-[11px] font-bold text-slate-400 mt-1 uppercase">Recepitents</p></div>
        </div>

        <div className="relative border border-slate-100 p-5 rounded-3xl flex items-center justify-between overflow-hidden">
          <div><h4 className="text-2xl font-black text-slate-900 leading-none">807</h4><p className="text-xs font-bold text-slate-400 mt-1.5 uppercase">Total Sent</p></div>
          <div className="h-11 w-11 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center text-lg"><i className="bi bi-arrow-up-right"></i></div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs font-bold">
          <div className="p-4 bg-slate-50/70 border border-slate-100 rounded-2xl flex flex-col gap-3"><div className="h-8 w-8 bg-purple-100 text-purple-600 text-sm rounded-lg flex items-center justify-center"><i className="bi bi-envelope"></i></div><div><h5 className="text-base font-black text-slate-900 leading-none">3</h5><p className="text-[10px] text-slate-400 mt-1 uppercase">Email</p></div></div>
          <div className="p-4 bg-slate-50/70 border border-slate-100 rounded-2xl flex flex-col gap-3"><div className="h-8 w-8 bg-amber-100 text-amber-600 text-sm rounded-lg flex items-center justify-center"><i className="bi bi-chat-left-text"></i></div><div><h5 className="text-base font-black text-slate-900 leading-none">1</h5><p className="text-[10px] text-slate-400 mt-1 uppercase">SMS</p></div></div>
        </div>
      </div>

    </div>
  );
}

function ChannelCard({ active, onClick, icon, title, desc }) {
  return (
    <div onClick={onClick} className={`p-4 border rounded-2xl text-left cursor-pointer transition select-none flex flex-col gap-1.5 ${active ? 'bg-indigo-50/40 border-indigo-500' : 'bg-white border-slate-100 hover:bg-slate-50'}`}>
      <span className={`text-sm ${active ? 'text-indigo-600' : 'text-slate-400'}`}><i className={`bi ${icon}`}></i></span>
      <h4 className="font-extrabold text-xs text-slate-900 leading-tight">{title}</h4>
      <p className="text-[10px] text-slate-400 font-semibold leading-normal">{desc}</p>
    </div>
  );
}
