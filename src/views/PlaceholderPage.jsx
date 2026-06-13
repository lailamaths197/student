import React from 'react';
import { useLocation } from 'react-router-dom';

export default function PlaceholderPage() {
  const location = useLocation();
  return (
    <div className="flex items-center justify-center h-[65vh] text-slate-400 border-2 border-dashed border-slate-200 rounded-2xl bg-white">
      <p className="text-lg font-medium capitalize">
        Workspace Panel: <span className="text-indigo-600 font-bold font-mono">{location.pathname}</span>
      </p>
    </div>
  );
}
