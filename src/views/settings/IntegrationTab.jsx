import React, { useState } from 'react';

export default function IntegrationTab() {
  const [stripeActive, setStripeActive] = useState(true);
  const [razorpayActive, setRazorpayActive] = useState(true);

  const handleSaveIntegration = (gateway) => {
    alert(`Success! Secure authorization credentials configuration for [${gateway.toUpperCase()}] transaction endpoint updated.`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start animate-fadeIn">
      
      {/* STRIPE CARD PANEL CONTAINER */}
      <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-5">
        <div className="flex justify-between items-center border-b border-slate-50 pb-2">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center text-lg shadow-xs"><i className="bi bi-credit-card-2-front"></i></div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 leading-none">Stripe</h3>
              <p className="text-xs text-slate-400 font-semibold mt-1">Accept online fee payments via cards</p>
            </div>
          </div>
          {/* Status Toggle Switch */}
          <label className="relative inline-flex items-center cursor-pointer select-none">
            <input type="checkbox" checked={stripeActive} onChange={e => setStripeActive(e.target.checked)} className="sr-only peer" />
            <div className="w-9 h-5 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600" />
          </label>
        </div>

        <div className="space-y-4 pt-1">
          <InputField label="Secret Key" placeholder="••••••••••••••••••••••••••••••••" value="sk_live_51Nz..." />
          <InputField label="WebHook Secret" placeholder="••••••••••••••••••••••••••••••••" value="whsec_abc123..." />
        </div>

        <button onClick={() => handleSaveIntegration('Stripe')} className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-md shadow-indigo-100 transition cursor-pointer"><i className="bi bi-check-lg"></i> Save</button>
      </div>

      {/* RAZORPAY CARD PANEL CONTAINER */}
      <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-5">
        <div className="flex justify-between items-center border-b border-slate-50 pb-2">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center text-lg shadow-xs"><i className="bi bi-wallet2"></i></div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 leading-none">Razorpay</h3>
              <p className="text-xs text-slate-400 font-semibold mt-1">Indian payment gateway for fees collect</p>
            </div>
          </div>
          {/* Status Toggle Switch */}
          <label className="relative inline-flex items-center cursor-pointer select-none">
            <input type="checkbox" checked={razorpayActive} onChange={e => setRazorpayActive(e.target.checked)} className="sr-only peer" />
            <div className="w-9 h-5 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600" />
          </label>
        </div>

        <div className="space-y-4 pt-1">
          <InputField label="Key ID" placeholder="rzp_live_..." value="rzp_live_a1b2c3d4e5f6" isPassword={false} />
          <InputField label="Key Secret" placeholder="••••••••••••••••••••••••••••••••" value="secret_key_matrix_778" />
        </div>

        <button onClick={() => handleSaveIntegration('Razorpay')} className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-md shadow-indigo-100 transition cursor-pointer"><i className="bi bi-check-lg"></i> Save</button>
      </div>

    </div>
  );
}

// INNER UTILITY INPUT CONFIG WITH VISIBILITY REACTION ICON EYE WIRING
function InputField({ label, placeholder, value, isPassword = true }) {
  const [visible, setVisible] = useState(!isPassword);
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-bold text-slate-700 tracking-wide">{label}</label>
      <div className="relative w-full">
        <input 
          type={visible ? "text" : "password"} 
          defaultValue={value}
          placeholder={placeholder}
          className="w-full border border-slate-200 rounded-xl px-4 py-2 text-sm bg-slate-50/30 text-slate-700 font-semibold font-mono focus:bg-white focus:outline-none transition pr-10" 
        />
        <button type="button" onClick={() => setVisible(!visible)} className="absolute right-3.5 top-2 text-slate-400 hover:text-slate-600 transition"><i className={`bi ${visible ? 'bi-eye-slash' : 'bi-eye'}`}></i></button>
      </div>
    </div>
  );
}
