import React, { useState, useEffect, useRef } from 'react';

const INITIAL_CONVERSATIONS = [
  { 
    id: 1, 
    name: 'Sarah Smith', 
    role: 'Parent (Alice Freeman)', 
    type: 'Parents',
    avatar: 'https://unsplash.com',
    timeLabel: '10:42 AM',
    unreadCount: 0,
    online: true,
    lastText: "That's wonderful news! Th...",
    messages: [
      { id: 101, sender: 'me', text: "Good morning Mrs. Smith! I wanted to give you a quick update on Alice's performance in class lately.", time: '09:35 AM' },
      { id: 102, sender: 'them', text: "Good morning Mr. Fox! Oh, I'd love to hear about it. How is she doing?", time: '09:40 AM' },
      { id: 103, sender: 'me', text: "She is doing fantastically. She just scored a 92% on her mid-term physics exam! Her practical work has also improved significantly.", time: '09:41 AM' },
      { id: 104, sender: 'them', text: "That's wonderful news! Thank you for the update and your continued support. She has been studying very hard.", time: '10:42 AM' },
    ]
  },
  { 
    id: 2, 
    name: 'Michael Johnson', 
    role: 'Student', 
    type: 'Students',
    avatar: 'https://unsplash.com',
    timeLabel: '09:15 AM',
    unreadCount: 2,
    online: true,
    lastText: "Can we schedule a meetin...",
    messages: [
      { id: 201, sender: 'them', text: "Hello teacher, can we schedule a meeting to look over my last project grades?", time: '09:15 AM' }
    ]
  },
  { 
    id: 3, 
    name: 'David Martinez', 
    role: 'Student', 
    type: 'Students',
    avatar: 'https://unsplash.com',
    timeLabel: 'Yesterday',
    unreadCount: 0,
    online: false,
    lastText: "I have submitted my assign...",
    messages: [
      { id: 301, sender: 'them', text: "I have submitted my assignment chapter 4 solutions online.", time: 'Yesterday' }
    ]
  },
  { 
    id: 4, 
    name: 'Emma Chen', 
    role: 'Student', 
    type: 'Students',
    avatar: 'https://unsplash.com',
    timeLabel: 'Yesterday',
    unreadCount: 0,
    online: true,
    lastText: "Thank you for the feedbac...",
    messages: [
      { id: 401, sender: 'them', text: "Thank you for the feedback on my geometry test, I will focus more on theorems.", time: 'Yesterday' }
    ]
  },
  { 
    id: 5, 
    name: 'Priya Patel', 
    role: 'Student', 
    type: 'Students',
    avatar: 'https://unsplash.com',
    timeLabel: 'Mon',
    unreadCount: 1,
    online: true,
    lastText: "Sir, could you please expla...",
    messages: [
      { id: 501, sender: 'them', text: "Sir, could you please explain question 5 from the trigonometry quiz tomorrow?", time: 'Mon' }
    ]
  }
];

export default function MessagesPage() {
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [activeChatId, setActiveChatId] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSubTab, setActiveSubTab] = useState('All'); // 'All' | 'Students' | 'Parents'
  const [inputMessage, setInputMessage] = useState('');
  
  const chatEndRef = useRef(null);
  const currentChat = conversations.find(c => c.id === activeChatId) || conversations[0];

  // 1. Auto-scroll to lowest chat line when thread updates
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentChat?.messages]);

  // 2. Clear unread counters automatically upon viewport mounting
  const selectConversation = (id) => {
    setActiveChatId(id);
    setConversations(prev => prev.map(c => c.id === id ? { ...c, unreadCount: 0 } : c));
  };

  // 3. Send Message Text Logic Handler
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsg = {
      id: Date.now(),
      sender: 'me',
      text: inputMessage.trim(),
      time: timestamp
    };

    setConversations(prev => prev.map(c => {
      if (c.id === activeChatId) {
        return {
          ...c,
          lastText: inputMessage.trim().substring(0, 25) + (inputMessage.length > 25 ? '...' : ''),
          timeLabel: 'Just now',
          messages: [...c.messages, newMsg]
        };
      }
      return c;
    }));

    setInputMessage('');
  };

  const handleMarkAllRead = () => {
    setConversations(prev => prev.map(c => ({ ...c, unreadCount: 0 })));
    alert("All conversations marked as read!");
  };

  // 4. Contact Sidebar Dual Pipeline Filter
  const filteredContacts = conversations.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeSubTab === 'All' || c.type === activeSubTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div className="w-full font-sans text-slate-800 pb-24 relative min-h-[calc(100vh-140px)]">
      
      {/* ACTION TOP HEADER ROW */}
      <section className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Messages</h1>
        </div>
        <div className="flex items-center gap-3">
          <button 
            type="button"
            onClick={handleMarkAllRead}
            className="flex items-center gap-1.5 px-4 py-2 border border-slate-200 text-slate-600 hover:text-slate-900 bg-white text-xs font-bold rounded-xl shadow-xs transition cursor-pointer"
          >
            Mark all as read
          </button>
          <button 
            type="button"
            className="flex items-center gap-1.5 px-4 py-2 bg-[#4F39F6] hover:bg-[#3b27db] text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/10 transition cursor-pointer"
          >
            💬 New Message
          </button>
        </div>
      </section>

      {/* CORE SPLIT MOCKUP VIEW WORKSPACE LAYOUT CONTAINER */}
      <div className="grid grid-cols-1 lg:grid-cols-3 bg-white border border-slate-100 rounded-[28px] shadow-sm overflow-hidden h-[600px]">
        
        {/* SIDEBAR: CONTACT LIST AREA */}
        <div className="border-r border-slate-100 flex flex-col h-full bg-slate-50/30">
          
          {/* Search box packaging layer */}
          <div className="p-4 border-b border-slate-100 bg-white">
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-slate-400 text-xs">🔍</span>
              <input 
                type="text"
                placeholder="Search messages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-slate-200 bg-slate-50/50 rounded-xl text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#4F39F6] focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Sub-tab selection row controllers */}
          <div className="flex gap-2 px-4 py-2 border-b border-slate-100/50 bg-white text-[11px] font-extrabold">
            {['All', 'Students', 'Parents'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveSubTab(tab)}
                className={`px-3 py-1.5 rounded-lg transition-all border cursor-pointer ${
                  activeSubTab === tab 
                    ? 'bg-[#EEECFF] text-[#4F39F6] border-[#4F39F6]/20 font-black' 
                    : 'bg-white text-slate-400 border-slate-200 hover:text-slate-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Scrolling Contact Item List */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100/60">
            {filteredContacts.length === 0 ? (
              <p className="p-6 text-center text-xs text-slate-400 font-medium">No contacts match filter.</p>
            ) : (
              filteredContacts.map((contact) => {
                const isSelected = contact.id === activeChatId;
                return (
                  <div
                    key={contact.id}
                    onClick={() => selectConversation(contact.id)}
                    className={`p-4 flex items-start gap-3 cursor-pointer transition-colors relative ${
                      isSelected ? 'bg-[#EEECFF]/40 border-r-4 border-[#4F39F6]' : 'hover:bg-slate-50/50 bg-white'
                    }`}
                  >
                    {/* Avatar with absolute online status tag indicators */}
                    <div className="relative shrink-0">
                      <img src={contact.avatar} alt={contact.name} className="w-10 h-10 rounded-full object-cover border border-slate-100" />
                      {contact.online && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white" />}
                    </div>

                    {/* Meta labels details columns */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-0.5">
                        <h4 className="text-xs font-black text-slate-900 truncate">{contact.name}</h4>
                        <span className="text-[10px] text-slate-400 font-bold shrink-0">{contact.timeLabel}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 truncate font-medium">{contact.lastText}</p>
                    </div>

                                       {/* Absolute count alerts widget placement */}
                    {contact.unreadCount > 0 && (
                      <span className="absolute bottom-4 right-4 bg-rose-500 text-white font-mono font-black text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                        {contact.unreadCount}
                      </span>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* VIEWPORT CANVAS PANEL: ACTIVE CONVERSATION THREAD */}
        <div className="lg:col-span-2 flex flex-col h-full bg-slate-50/30">
          
          {/* TOP CORE SUB-HEADER HEADER CHAT INFO DESK */}
          <div className="p-4 border-b border-slate-100 bg-white flex justify-between items-center shadow-2xs">
            <div className="flex items-center gap-3">
              <img src={currentChat.avatar} alt={currentChat.name} className="w-10 h-10 rounded-full object-cover border border-slate-100" />
              <div>
                <h3 className="text-sm font-black text-slate-900 leading-tight">{currentChat.name}</h3>
                <p className="text-[10px] text-slate-400 font-bold tracking-wide mt-0.5">{currentChat.role}</p>
              </div>
            </div>
            {/* Call action template icon hooks from layout mockup bar specs */}
            <div className="flex items-center gap-4 text-slate-400 text-sm">
              <button type="button" className="hover:text-slate-700 cursor-pointer">📞</button>
              <button type="button" className="hover:text-slate-700 cursor-pointer">📹</button>
              <button type="button" className="hover:text-slate-700 cursor-pointer">ℹ️</button>
            </div>
          </div>

          {/* CHAT BUBBLES CANVAS CONTAINER */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/20">
            <div className="text-center my-2">
              <span className="inline-block px-3 py-1 bg-white border border-slate-100 rounded-full text-[10px] text-slate-400 font-bold shadow-2xs">
                Today, 09:30 AM
              </span>
            </div>

            {currentChat.messages.map((msg) => {
              const isMe = msg.sender === 'me';
              return (
                <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                  <div className="flex items-end gap-2 max-w-[75%]">
                    
                    {!isMe && <img src={currentChat.avatar} alt="avatar" className="w-6 h-6 rounded-full object-cover shrink-0 mb-1" />}
                    
                    <div className={`p-3.5 rounded-[20px] text-xs font-semibold leading-relaxed shadow-2xs ${
                      isMe 
                        ? 'bg-[#4F39F6] text-white rounded-br-none' 
                        : 'bg-white border border-slate-100 text-slate-800 rounded-bl-none'
                    }`}>
                      <p>{msg.text}</p>
                    </div>

                    {isMe && <span className="text-[9px] text-slate-400 font-bold mb-1 font-mono">✓</span>}
                  </div>
                  <span className="text-[9px] text-slate-400 font-bold mt-1 px-8 font-mono">{msg.time}</span>
                </div>
              );
            })}
            <div ref={chatEndRef} />
          </div>

          {/* BOTTOM ATTACHMENT AND MESSAGE ENTRY BAR INTERFACE */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-100 bg-white flex items-center gap-3">
            <div className="flex items-center gap-2 text-slate-400 text-base border-r border-slate-100 pr-2">
              <button type="button" className="hover:text-slate-600 cursor-pointer">📎</button>
              <button type="button" className="hover:text-slate-600 cursor-pointer">🖼️</button>
            </div>
            
            <input 
              type="text" 
              placeholder="Type your message here..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              className="flex-1 px-2 py-1 bg-transparent text-xs font-semibold text-slate-800 focus:outline-none placeholder-slate-400"
            />

            <div className="flex items-center gap-3">
              <button type="button" className="text-slate-400 hover:text-slate-600 text-sm cursor-pointer">😊</button>
              <button 
                type="submit"
                className="w-8 h-8 rounded-xl bg-[#4F39F6] hover:bg-[#3b27db] text-white flex items-center justify-center font-bold transition shadow-md shadow-indigo-600/20 cursor-pointer"
              >
                ➔
              </button>
            </div>
          </form>

        </div>
      </div>

      {/* FLOATING ACTION TOOL: FIXED AI ASSISTANT POSITION BOX */}
      <div className="fixed bottom-6 right-8 z-40">
        <button 
          type="button"
          className="flex items-center gap-2 px-5 py-3 bg-[#4F39F6] text-white font-bold text-sm rounded-full hover:bg-[#3b27db] shadow-xl shadow-indigo-600/30 transition transform hover:scale-105 cursor-pointer"
        >
          <span>✨ AI Assistant</span>
        </button>
      </div>

    </div>
  );
}
