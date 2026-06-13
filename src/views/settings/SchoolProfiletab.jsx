import React, { useState } from 'react';

export default function SchoolProfileTab() {
  const [formData, setFormData] = useState({
    schoolName: 'Lincoln Academy',
    email: 'hfdauiskf2@gmial.com',
    phone: '8493208402', // Cleaned default to a standard 10-digit baseline string
    website: 'WWW.lincoinacademy.edu',
    address: '123 Education Drive, Springfield, IL 62850',
    board: 'CBSE',
    estYear: '1985'
  });

  // ✅ STATE HOOK TO STORAGE FIELD CRITERIA VALIDATION ERRORS
  const [errors, setErrors] = useState({});
  const [logoPreview, setLogoPreview] = useState(null);
  const[IsSubmitting, setIsSubmitting] = useState(false);
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear field-specific validation warning banners asynchronously upon user keystroke updates
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("The selected image profile asset size exceeds the permitted 2MB parameter constraint threshold.");
        return;
      }
      setLogoPreview(URL.createObjectURL(file));
    }
  };

  // ✅ REGEX VALIDATION ENGINE PROCESSING BINDINGS
  const validateForm = () => {
    let tempErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$/i;
    const numericPattern = /^\d+$/;

    if (!formData.schoolName.trim()) {
      tempErrors.schoolName = "School name field identity descriptor context is required.";
    }

    if (!formData.email.trim()) {
      tempErrors.email = "Primary institutional email contact handle is required.";
    } else if (!emailPattern.test(formData.email)) {
      tempErrors.email = "Please apply a fully structural valid institutional email format schema.";
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = "Primary communications telephone registry verification is required.";
    } else if (!numericPattern.test(formData.phone)) {
      tempErrors.phone = "Phone numbers must strictly contain only numeric digit sequences.";
    } else if (formData.phone.length < 7 || formData.phone.length > 15) {
      tempErrors.phone = "Please enter a valid telephone coordinate parameter (7-15 digits long).";
    }

    if (!formData.website.trim()) {
      tempErrors.website = "Public domain URL web asset resource path address link is required.";
    } else if (!urlPattern.test(formData.website)) {
      tempErrors.website = "Please specify a cleanly configured public website link standard handle.";
    }

    if (!formData.address.trim()) {
      tempErrors.address = "Institutional geocode mailing structural physical address is required.";
    }

    if (!formData.estYear.trim()) {
      tempErrors.estYear = "Foundational establishment timeline calendar index parameter required.";
    } else if (!numericPattern.test(formData.estYear)) {
      tempErrors.estYear = "The established year field marker must strictly carry digits only.";
    } else {
      const yearInt = parseInt(formData.estYear, 10);
      const currentYear = new Date().getFullYear();
      if (yearInt < 1000 || yearInt > currentYear) {
        tempErrors.estYear = `Please enter a valid historic calendar year index between 1000 and ${currentYear}.`;
      }
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0; // Evaluates accurate true balance parameters if zero violations remain discovered
  };

 const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      // Fake network request simulation
      await new Promise(resolve => setTimeout(resolve, 1200));
      alert("Success! Your institutional setting parameter modifications have been authorized and saved.");
      console.log("Validated Form Submission Payload Bundle:", formData);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm space-y-6 max-w-3xl animate-fadeIn">
      
      {/* SECTION BANNER TITLE ROW */}
      <div className="border-b border-slate-50 pb-2">
        <h3 className="text-lg font-extrabold text-slate-900 leading-none">School Profile</h3>
      </div>

      {/* GRAPHIC LOGO UPLOADER BOX WRAPPER */}
      <div className="flex items-center gap-4">
        <label className="relative group cursor-pointer h-16 w-16 rounded-full border-2 border-dashed border-slate-200 bg-slate-50 flex items-center justify-center overflow-hidden shrink-0">
          {logoPreview ? (
            <img src={logoPreview} alt="School Logo" className="w-full h-full object-cover" />
          ) : (
            <div className="h-9 w-9 rounded-full bg-slate-200/60 flex items-center justify-center text-slate-400">
              <i className="bi bi-building text-lg"></i>
            </div>
          )}
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-150">
            <i className="bi bi-camera text-white text-sm"></i>
          </div>
          <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
        </label>
        
        <div>
          <label className="cursor-pointer font-bold text-sm text-slate-800 hover:text-indigo-600 transition flex items-center gap-1.5">
            <i className="bi bi-upload"></i> Upload Logo
            <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
          </label>
          <p className="text-[11px] font-semibold text-slate-400 mt-1">PNG or JPG max 2MB</p>
        </div>
      </div>

      {/* INPUT FORM GRID MATRIX COGNIZANT LOOKUPS */}
      <div className="space-y-4">
        
        {/* School Name Input Box */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">School Name</label>
          <input 
            type="text" name="schoolName" value={formData.schoolName} onChange={handleInputChange}
            className={`w-full border rounded-xl px-4 py-3 text-sm bg-slate-50/20 text-slate-800 font-semibold focus:bg-white focus:outline-none focus:ring-2 transition ${errors.schoolName ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-indigo-100'}`}
          />
          {errors.schoolName && <p className="text-xs text-rose-500 font-semibold flex items-center gap-1 mt-0.5"><i className="bi bi-exclamation-circle"></i>{errors.schoolName}</p>}
        </div>

        {/* Email Address Input Box */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Email</label>
          <input 
            type="text" name="email" value={formData.email} onChange={handleInputChange}
            className={`w-full border rounded-xl px-4 py-3 text-sm bg-slate-50/20 text-slate-800 font-semibold focus:bg-white focus:outline-none focus:ring-2 transition ${errors.email ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-indigo-100'}`}
          />
          {errors.email && <p className="text-xs text-rose-500 font-semibold flex items-center gap-1 mt-0.5"><i className="bi bi-exclamation-circle"></i>{errors.email}</p>}
        </div>

        {/* Contact Phone & Website Split Row Input Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Phone</label>
            <input 
              type="text" name="phone" value={formData.phone} onChange={handleInputChange}
              className={`w-full border rounded-xl px-4 py-3 text-sm bg-slate-50/20 text-slate-800 font-semibold focus:bg-white focus:outline-none focus:ring-2 transition ${errors.phone ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-indigo-100'}`}
            />
            {errors.phone && <p className="text-xs text-rose-500 font-semibold flex items-center gap-1 mt-0.5"><i className="bi bi-exclamation-circle"></i>{errors.phone}</p>}
          </div>
          
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Website</label>
            <input 
              type="text" name="website" value={formData.website} onChange={handleInputChange}
              className={`w-full border rounded-xl px-4 py-3 text-sm bg-slate-50/20 text-slate-800 font-semibold focus:bg-white focus:outline-none focus:ring-2 transition ${errors.website ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-indigo-100'}`}
            />
            {errors.website && <p className="text-xs text-rose-500 font-semibold flex items-center gap-1 mt-0.5"><i className="bi bi-exclamation-circle"></i>{errors.website}</p>}
          </div>
        </div>

        {/* Address Location Input Box */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Address</label>
          <input 
            type="text" name="address" value={formData.address} onChange={handleInputChange}
            className={`w-full border rounded-xl px-4 py-3 text-sm bg-slate-50/20 text-slate-800 font-semibold focus:bg-white focus:outline-none focus:ring-2 transition ${errors.address ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-indigo-100'}`}
          />
          {errors.address && <p className="text-xs text-rose-500 font-semibold flex items-center gap-1 mt-0.5"><i className="bi bi-exclamation-circle"></i>{errors.address}</p>}
        </div>
        {/* Board / Affiliation Selection Dropdown and Established Year Split Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Board / Affiliation</label>
            <div className="relative flex items-center bg-slate-50/20 border border-slate-200 rounded-xl px-3 py-2.5 shadow-sm">
              <i className="bi bi-funnel text-slate-400 text-sm mr-2.5" />
              <select 
                name="board" 
                value={formData.board} 
                onChange={handleInputChange}
                className="bg-transparent text-sm font-semibold text-slate-700 focus:outline-none cursor-pointer w-full pr-1"
              >
                <option value="CBSE">CBSE</option>
                <option value="ICSE">ICSE</option>
                <option value="IB">IB Board</option>
                <option value="State Board">State Board</option>
              </select>
            </div>
          </div>
          
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Established Year</label>
            <input 
              type="text" 
              name="estYear" 
              value={formData.estYear} 
              onChange={handleInputChange}
              className={`w-full border rounded-xl px-4 py-3 text-sm bg-slate-50/20 text-slate-800 font-semibold focus:bg-white focus:outline-none focus:ring-2 transition ${errors.estYear ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-indigo-100'}`}
            />
            {errors.estYear && (
              <p className="text-xs text-rose-500 font-semibold flex items-center gap-1 mt-0.5">
                <i className="bi bi-exclamation-circle"></i> {errors.estYear}
              </p>
            )}
          </div>
        </div>

     
      {/* SUBMIT ACTION TRIGGER DISPATCH BUTTON */}
<div className="pt-2">
  <button
    type="submit"
    disabled={IsSubmitting}
    className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-xs font-bold text-white shadow-md shadow-blue-100 transition duration-150 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
  >
    {IsSubmitting ? (
      <>
        <span className="h-3 w-3 animate-spin rounded-full border-2 border-white border-t-transparent" />
        Saving...
      </>
    ) : (
      'Save Changes'
    )}
  </button>
</div>

</div>
</form>
  )}