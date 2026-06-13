import React, { useState } from 'react';

export default function AddStudentModal({ isOpen, onClose, onSave }) {
  // Setup isolated field entries initial states
  const initialFormState = {
    firstName: '', lastName: '', email: '', phone: '',
    dob: '', gradeClass: '', section: '', parentName: '',
    parentPhone: '', status: 'Active', photo: null
  };

  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [previewUrl, setPreviewUrl] = useState(null);

  if (!isOpen) return null;

  // Handle local state field manipulation
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  // Mock photo upload handler mapping
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, photo: file }));
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  // VALIDATION PATTERNS CORE ENGINE
  const validateForm = () => {
    let tempErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{7,15}$/; // Tracks standard numeric lengths safely

    if (!formData.firstName.trim()) tempErrors.firstName = "First name field is required";
    if (!formData.lastName.trim()) tempErrors.lastName = "Last name field is required";
    
    if (!formData.email.trim()) {
      tempErrors.email = "Email pointer context is required";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Please supply a fully structured valid email handle";
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = "Contact verification phone text is required";
    } else if (!phoneRegex.test(formData.phone.replace(/[^0-9]/g, ''))) {
      tempErrors.phone = "Phone number entry must only carry numeric components";
    }

    if (!formData.dob) tempErrors.dob = "Date of birth selector context is required";
    if (!formData.gradeClass.trim()) tempErrors.gradeClass = "Class group specification missing";
    if (!formData.section.trim()) tempErrors.section = "Section coordinate input required";
    if (!formData.parentName.trim()) tempErrors.parentName = "Primary guardian name field required";
    
    if (!formData.parentPhone.trim()) {
      tempErrors.parentPhone = "Guardian primary emergency phone is required";
    } else if (!phoneRegex.test(formData.parentPhone.replace(/[^0-9]/g, ''))) {
      tempErrors.parentPhone = "Guardian phone must only carry numeric configurations";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Create unified registry object parsing template data configurations
      const standardUserPayload = {
        id: `STU-${Math.floor(10000 + Math.random() * 90000)}`,
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        avatar: previewUrl || 'https://unsplash.com',
        class: `${formData.gradeClass} - ${formData.section.toUpperCase()}`,
        guardian: formData.parentName,
        relation: 'Parent Link',
        status: formData.status,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
      };
      
      onSave(standardUserPayload);
      setFormData(initialFormState);
      setPreviewUrl(null);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all duration-300 animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-slate-100 p-6 md:p-8 custom-scrollbar">
        
        {/* Header Panel */}
        <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-3">
          <h2 className="text-xl font-bold text-slate-900">Add New Student</h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition">
            <i className="bi bi-x-lg text-lg"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* IMAGE UPLOADER GRAPHIC COMPONENT */}
          <div className="flex flex-col items-center justify-center mb-4">
            <label className="relative group cursor-pointer flex flex-col items-center justify-center w-24 h-24 rounded-full border-2 border-dashed border-slate-200 bg-slate-50/50 hover:bg-slate-50 hover:border-indigo-400 transition overflow-hidden">
              {previewUrl ? (
                <img src={previewUrl} alt="Avatar preview" className="w-full h-full object-cover" />
              ) : (
                <div className="text-center flex flex-col items-center justify-center p-2">
                  <i className="bi bi-cloud-arrow-up text-slate-400 text-2xl mb-0.5 group-hover:text-indigo-500 transition"></i>
                  <span className="text-[10px] text-slate-400 font-bold group-hover:text-indigo-500">Upload Photo</span>
                </div>
              )}
              <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
            </label>
          </div>

          {/* FLUID TEXT ENTRIES FIELD FORM GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* First Name Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">First Name</label>
              <input 
                type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="john"
                className={`w-full px-4 py-2.5 border rounded-xl text-sm bg-slate-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:bg-white transition ${errors.firstName ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-indigo-100'}`}
              />
              {errors.firstName && <p className="text-xs text-rose-500 font-semibold flex items-center gap-1"><i className="bi bi-exclamation-circle"></i>{errors.firstName}</p>}
            </div>

            {/* Last Name Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Last Name</label>
              <input 
                type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Raj"
                className={`w-full px-4 py-2.5 border rounded-xl text-sm bg-slate-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:bg-white transition ${errors.lastName ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-indigo-100'}`}
              />
              {errors.lastName && <p className="text-xs text-rose-500 font-semibold flex items-center gap-1"><i className="bi bi-exclamation-circle"></i>{errors.lastName}</p>}
            </div>

            {/* Email Input */}
            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Email</label>
              <input 
                type="text" name="email" value={formData.email} onChange={handleChange} placeholder="hfdauiskf2@gmial.com"
                className={`w-full px-4 py-2.5 border rounded-xl text-sm bg-slate-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:bg-white transition ${errors.email ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-indigo-100'}`}
              />
              {errors.email && <p className="text-xs text-rose-500 font-semibold flex items-center gap-1"><i className="bi bi-exclamation-circle"></i>{errors.email}</p>}
            </div>

            {/* Phone Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Phone</label>
              <input 
                type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="8493208402q"
                className={`w-full px-4 py-2.5 border rounded-xl text-sm bg-slate-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:bg-white transition ${errors.phone ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-indigo-100'}`}
              />
              {errors.phone && <p className="text-xs text-rose-500 font-semibold flex items-center gap-1"><i className="bi bi-exclamation-circle"></i>{errors.phone}</p>}
            </div>

            {/* Date of Birth Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Date of birth</label>
              <input 
                type="date" name="dob" value={formData.dob} onChange={handleChange}
                className={`w-full px-4 py-2.5 border rounded-xl text-sm bg-slate-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:bg-white transition uppercase text-slate-400 ${errors.dob ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-indigo-100'}`}
              />
              {errors.dob && <p className="text-xs text-rose-500 font-semibold flex items-center gap-1"><i className="bi bi-exclamation-circle"></i>{errors.dob}</p>}
            </div>

                        {/* Grade/Class Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Grade/Class</label>
              <input 
                type="text" 
                name="gradeClass" 
                value={formData.gradeClass} 
                onChange={handleChange} 
                placeholder="eg.Grade 5"
                className={`w-full px-4 py-2.5 border rounded-xl text-sm bg-slate-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:bg-white transition ${errors.gradeClass ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-indigo-100'}`}
              />
              {errors.gradeClass && (
                <p className="text-xs text-rose-500 font-semibold flex items-center gap-1">
                  <i className="bi bi-exclamation-circle"></i> {errors.gradeClass}
                </p>
              )}
            </div>

            {/* Section Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Section</label>
              <input
                type="text" 
                name="section" 
                value={formData.section} 
                onChange={handleChange} 
                placeholder="eg.A"
                className={`w-full px-4 py-2.5 border rounded-xl text-sm bg-slate-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:bg-white transition ${errors.section ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-indigo-100'}`}
              />
              {errors.section && (
                <p className="text-xs text-rose-500 font-semibold flex items-center gap-1">
                  <i className="bi bi-exclamation-circle"></i> {errors.section}
                </p>
              )}
            </div>
          </div>

          {/* PARTITION: PARENT INFORMATION SEPARATOR */}
          <div className="pt-2 border-t border-slate-100">
            <h3 className="text-sm font-extrabold text-slate-900 mb-4 tracking-wide">Parent Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Parent Name Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Parent Name</label>
                <input
                  type="text" 
                  name="parentName" 
                  value={formData.parentName} 
                  onChange={handleChange} 
                  placeholder="john"
                  className={`w-full px-4 py-2.5 border rounded-xl text-sm bg-slate-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:bg-white transition ${errors.parentName ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-indigo-100'}`}
                />
                {errors.parentName && (
                  <p className="text-xs text-rose-500 font-semibold flex items-center gap-1">
                    <i className="bi bi-exclamation-circle"></i> {errors.parentName}
                  </p>
                )}
              </div>

              {/* Parent Phone Number Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Phone Number</label>
                <input
                  type="text" 
                  name="parentPhone" 
                  value={formData.parentPhone} 
                  onChange={handleChange} 
                  placeholder="8903432890"
                  className={`w-full px-4 py-2.5 border rounded-xl text-sm bg-slate-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:bg-white transition ${errors.parentPhone ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-indigo-100'}`}
                />
                {errors.parentPhone && (
                  <p className="text-xs text-rose-500 font-semibold flex items-center gap-1">
                    <i className="bi bi-exclamation-circle"></i> {errors.parentPhone}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* LOWER BLOCK CONTROL ACTION REGION STATUS MATRIX SELECTION */}
          <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex flex-col gap-1.5 w-36">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Status</label>
              <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 shadow-sm">
                <i className="bi bi-filter-circle text-slate-400 text-sm mr-2"></i>
                <select 
                  name="status" 
                  value={formData.status} 
                  onChange={handleChange}
                  className="bg-transparent text-sm font-semibold text-slate-700 focus:outline-none cursor-pointer pr-1 w-full"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            {/* ACTION SUBMIT / DISMISS CONTROL BUTTON RUNTIME HOOKS */}
            <div className="flex gap-3 w-full sm:w-auto justify-end mt-4 sm:mt-0">
              <button 
                type="button" 
                onClick={onClose}
                className="px-5 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm rounded-xl transition shadow-sm"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-xl transition shadow-sm"
              >
                Add Student
              </button>
            </div>
          </div>
          </form>
          </div>
          </div>)}
