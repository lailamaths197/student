import React, { useState } from 'react';
import AddStudentModal from './AddStudentModal'; // ✅ Import your new modal

// COMPLETE PARSED DATASET FROM FIGMA PROTOTYPE
const MOCK_USERS_DATA = {
  students: [
    { id: 'STU-24001', name: 'Alex Johnson', email: 'alex.j@example.com', avatar: 'https://unsplash.com', class: 'Grade 5 - A', guardian: 'Michael Johnson', relation: 'Father', status: 'Active', date: 'Oct 24, 2023' },
    { id: 'STU-24002', name: 'Sarah Williams', email: 'sarah.w@example.com', avatar: 'https://unsplash.com', class: 'Grade 6 - B', guardian: 'Emma Williams', relation: 'Mother', status: 'Inactive', date: 'Oct 22, 2023' },
    { id: 'STU-24003', name: 'David Chen', email: 'david.c@example.com', avatar: 'https://unsplash.com', class: 'Grade 4 - A', guardian: 'Robert Chen', relation: 'Father', status: 'Active', date: 'Oct 18, 2023' },
    { id: 'STU-24004', name: 'Maya Patel', email: 'maya.p@example.com', avatar: 'https://unsplash.com', class: 'Grade 7 - C', guardian: 'Sanjay Patel', relation: 'Father', status: 'Active', date: 'Oct 15, 2023' },
    { id: 'STU-24005', name: 'Lucas Silva', email: 'lucas.s@example.com', avatar: 'https://unsplash.com', class: 'Grade 5 - A', guardian: 'Maria Silva', relation: 'Mother', status: 'Active', date: 'Oct 10, 2023' },
    { id: 'STU-24006', name: 'Amina Okafor', email: 'amina.o@example.com', avatar: 'https://unsplash.com', class: 'Grade 6 - A', guardian: 'Chinedu Okafor', relation: 'Father', status: 'Active', date: 'Oct 08, 2023' },
    { id: 'STU-24007', name: 'Omar Hassan', email: 'omar.h@example.com', avatar: 'https://unsplash.com', class: 'Grade 4 - B', guardian: 'Layla Hassan', relation: 'Mother', status: 'Active', date: 'Oct 06, 2023' },
    { id: 'STU-24008', name: 'Yuki Tanaka', email: 'yuki.t@example.com', avatar: 'https://unsplash.com', class: 'Grade 7 - A', guardian: 'Ken Tanaka', relation: 'Father', status: 'Inactive', date: 'Oct 04, 2023' },
    { id: 'STU-24009', name: 'Noah Fischer', email: 'noah.f@example.com', avatar: 'https://unsplash.com', class: 'Grade 5 - B', guardian: 'Hannah Fischer', relation: 'Mother', status: 'Active', date: 'Oct 02, 2023' },
    { id: 'STU-24010', name: 'Isabella Cruz', email: 'isabella.c@example.com', avatar: 'https://unsplash.com', class: 'Grade 8 - A', guardian: 'Daniel Cruz', relation: 'Father', status: 'Active', date: 'Sep 29, 2023' },
    { id: 'STU-24011', name: 'Arjun Mehta', email: 'arjun.m@example.com', avatar: 'https://unsplash.com', class: 'Grade 3 - A', guardian: 'Priya Mehta', relation: 'Mother', status: 'Active', date: 'Sep 26, 2023' },
    { id: 'STU-24012', name: 'Chloe Adams', email: 'chloe.a@example.com', avatar: 'https://unsplash.com', class: 'Grade 6 - C', guardian: 'Rachel Adams', relation: 'Mother', status: 'Inactive', date: 'Sep 24, 2023' },
    { id: 'STU-24013', name: 'Kwame Mensah', email: 'kwame.m@example.com', avatar: 'https://unsplash.com', class: 'Grade 5 - C', guardian: 'Abena Mensah', relation: 'Mother', status: 'Active', date: 'Sep 22, 2023' },
    { id: 'STU-24014', name: 'Leila Rahman', email: 'leila.r@example.com', avatar: 'https://unsplash.com', class: 'Grade 7 - B', guardian: 'Nadia Rahman', relation: 'Mother', status: 'Active', date: 'Sep 19, 2023' },
    { id: 'STU-24015', name: 'Ethan Lim', email: 'ethan.l@example.com', avatar: 'https://unsplash.com', class: 'Grade 4 - C', guardian: 'Grace Lim', relation: 'Mother', status: 'Active', date: 'Sep 16, 2023' },
    { id: 'STU-24016', name: 'Sofia Whitecloud', email: 'sofia.w@example.com', avatar: 'https://unsplash.com', class: 'Grade 8 - B', guardian: 'Aaron Whitecloud', relation: 'Father', status: 'Inactive', date: 'Sep 14, 2023' },
    { id: 'STU-24017', name: 'Benjamin Scott', email: 'ben.s@example.com', avatar: 'https://unsplash.com', class: 'Grade 3 - B', guardian: 'Laura Scott', relation: 'Mother', status: 'Active', date: 'Sep 12, 2023' },
    { id: 'STU-24018', name: 'Olivia Novak', email: 'olivia.n@example.com', avatar: 'https://unsplash.com', class: 'Grade 5 - B', guardian: 'Marek Novak', relation: 'Father', status: 'Active', date: 'Sep 10, 2023' },
    { id: 'STU-24019', name: 'Jun Park', email: 'jun.p@example.com', avatar: 'https://unsplash.com', class: 'Grade 8 - C', guardian: 'Hana Park', relation: 'Mother', status: 'Active', date: 'Sep 08, 2023' },
    { id: 'STU-24020', name: 'Zara Bello', email: 'zara.b@example.com', avatar: 'https://unsplash.com', class: 'Grade 5 - A', guardian: 'Fatima Bello', relation: 'Mother', status: 'Active', date: 'Sep 06, 2023' },
    { id: 'STU-24021', name: 'Mateo Rivera', email: 'mateo.r@example.com', avatar: 'https://unsplash.com', class: 'Grade 3 - C', guardian: 'Camila Rivera', relation: 'Mother', status: 'Inactive', date: 'Sep 04, 2023' },
    { id: 'STU-24022', name: 'Nina Reyes', email: 'nina.r@example.com', avatar: 'https://unsplash.com', class: 'Grade 6 - B', guardian: 'Jose Reyes', relation: 'Father', status: 'Active', date: 'Sep 02, 2023' },
    { id: 'STU-24023', name: 'Rohan Kapoor', email: 'rohan.k@example.com', avatar: 'https://unsplash.com', class: 'Grade 4 - A', guardian: 'Anita Kapoor', relation: 'Mother', status: 'Active', date: 'Aug 30, 2023' },
    { id: 'STU-24024', name: 'Amira Said', email: 'amira.s@example.com', avatar: 'https://unsplash.com', class: 'Grade 8 - A', guardian: 'Samir Said', relation: 'Father', status: 'Active', date: 'Aug 28, 2023' },
    { id: 'STU-24025', name: 'Liam Petrov', email: 'liam.p@example.com', avatar: 'https://unsplash.com', class: 'Grade 7 - A', guardian: 'Elena Petrova', relation: 'Mother', status: 'Inactive', date: 'Aug 24, 2023' }
  ],
  staff: [
    { id: 'STF-99011', name: 'Marcus Vance', email: 'marcus@example.com', avatar: 'https://unsplash.com', class: 'Mathematics', guardian: 'HR Dept', relation: 'Fulltime', status: 'Active', date: 'Jan 15, 2021' },
    { id: 'STF-99012', name: 'Clara Oswald', email: 'clara@example.com', avatar: 'https://unsplash.com', class: 'History Dept', guardian: 'HR Dept', relation: 'Fulltime', status: 'Active', date: 'Mar 10, 2022' }
  ],
  parents: [
    { id: 'PAR-44021', name: 'Michael Johnson', email: 'michael.j@example.com', avatar: 'https://unsplash.com', class: '2 Students Assigned', guardian: 'Alex Johnson', relation: 'Parent Link', status: 'Active', date: 'Oct 24, 2023' }
  ]
};

export default function UsersPage() {
  const [activeTab, setActiveTab] = useState('students');
  const [searchQuery, setSearchQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
    // ✅ ADD INTERACTIVE STATE TO CONTROL MODAL VISIBILITY
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [usersList, setUsersList] = useState(MOCK_USERS_DATA); // Assign state track wrapper over static map object

  // CRITERIA FILTER ENGINE
  const currentDataList = MOCK_USERS_DATA[activeTab] || [];
  
  const filteredUsers = currentDataList.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          user.id.toLowerCase().includes(searchQuery.toLowerCase());
                          
    const matchesGrade = gradeFilter === 'all' || 
                         (user.class && user.class.toLowerCase().includes(gradeFilter.toLowerCase()));
                         
    const matchesStatus = statusFilter === 'all' || 
                          user.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesGrade && matchesStatus;
  });
   // ✅ ADD APPEND FUNCTION TO ADD STUDENTS IN RUNTIME
  const handleAddNewStudent = (newStudentPayload) => {
    setUsersList(prev => ({
      ...prev,
      students: [newStudentPayload, ...prev.students] // Automatically injects to top of your grid rows
    }));
    alert("New record added successfully!");
  };

  const handleEdit = (id) => alert(`Opening Edit window for entry ID: ${id}`);
  const handleDelete = (id) => alert(`Confirm deletion sequence for record: ${id}`);

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* SECTION HEADER BLOCK */}
      <section className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">User Management</h1>
          <p className="text-sm text-slate-500 mt-0.5">Manage Students, Staffs and parents across the school</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 font-semibold text-sm rounded-xl hover:bg-slate-50 shadow-sm transition">
            <i className="bi bi-box-arrow-in-up text-base"></i> Import Excel
          </button>
          <button 
        onClick={() => setIsModalOpen(true)} // ✅ Opens modal window overlay frame
        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white font-semibold text-sm rounded-xl hover:bg-indigo-700 shadow-sm transition"
      >
        <i className="bi bi-plus-lg"></i> Add Student
      </button>
        </div>
      </section>

      {/* METRIC SELECTION NAVIGATION TABS */}
      <section className="flex gap-4 mb-6 border-b border-slate-200 pb-px">
        <button 
          onClick={() => { setActiveTab('students'); setGradeFilter('all'); }}
          className={`flex items-center gap-2 pb-3 font-semibold text-sm transition relative ${activeTab === 'students' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Students
          <span className={`px-2 py-0.5 text-xs font-bold rounded-md ml-1 ${activeTab === 'students' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-200/60 text-slate-500'}`}>
            {MOCK_USERS_DATA.students.length.toString().padStart(2, '0')}
          </span>
          {activeTab === 'students' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-t-full" />}
        </button>

        <button
          onClick={() => { setActiveTab('staff'); setGradeFilter('all'); }}
          className={`flex items-center gap-2 pb-3 font-semibold text-sm transition relative ${activeTab === 'staff' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Staff
          <span className={`px-2 py-0.5 text-xs font-bold rounded-md ml-1 ${activeTab === 'staff' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-200/60 text-slate-500'}`}>
            {MOCK_USERS_DATA.staff.length.toString().padStart(2, '0')}
          </span>
          {activeTab === 'staff' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-t-full" />}
        </button>

        <button
          onClick={() => { setActiveTab('parents'); setGradeFilter('all'); }}
          className={`flex items-center gap-2 pb-3 font-semibold text-sm transition relative ${activeTab === 'parents' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Parents
          <span className={`px-2 py-0.5 text-xs font-bold rounded-md ml-1 ${activeTab === 'parents' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-200/60 text-slate-500'}`}>
            {MOCK_USERS_DATA.parents.length.toString().padStart(2, '0')}
          </span>
          {activeTab === 'parents' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-t-full" />}
        </button>
      </section>

      {/* FILTER CONTROLS TOOLBAR CONTROLS */}
      <section className="bg-white p-4 rounded-t-2xl border border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-80">
          <i className="bi bi-search absolute left-3.5 top-2.5 text-slate-400 text-sm"></i>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name or ID..."
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl bg-slate-50/50 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
          />
        </div>

        <div className="flex gap-3 w-full sm:w-auto justify-end">
          {activeTab === 'students' && (
            <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 shadow-sm">
              <i className="bi bi-funnel text-slate-400 text-sm mr-2"></i>
              <select
                value={gradeFilter}
                onChange={(e) => setGradeFilter(e.target.value)}
                className="bg-transparent text-sm font-semibold text-slate-700 focus:outline-none cursor-pointer pr-1"
              >
                <option value="all">All Grades</option>
                <option value="Grade 3">Grade 3</option>
                <option value="Grade 4">Grade 4</option>
                <option value="Grade 5">Grade 5</option>
                <option value="Grade 6">Grade 6</option>
                <option value="Grade 7">Grade 7</option>
                <option value="Grade 8">Grade 8</option>
              </select>
            </div>
          )}

          <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 shadow-sm">
            <i className="bi bi-filter-circle text-slate-400 text-sm mr-2"></i>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent text-sm font-semibold text-slate-700 focus:outline-none cursor-pointer pr-1"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </section>

      {/* CORE DATA DATATABLE GRID WORKSPACE */}
      <section className="bg-white rounded-b-2xl border-x border-b border-slate-100 shadow-sm overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[900px] text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/70 border-y border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="px-6 py-3.5">Student Details</th>
                <th className="px-6 py-3.5">Student ID</th>
                <th className="px-6 py-3.5">{activeTab === 'students' ? 'Grade/Class' : 'Department'}</th>
                <th className="px-6 py-3.5">{activeTab === 'students' ? 'Guardian' : 'Responsibility'}</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5">Joined Date</th>
                <th className="px-6 py-3.5 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
  {filteredUsers.length > 0 ? (
    filteredUsers.map((user) => (
      <tr key={user.id} className="hover:bg-slate-50/40 transition duration-150">
        <td className="px-6 py-3.5">
          <div className="flex items-center gap-3">
            <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover ring-1 ring-slate-100" />
            <div>
              <h4 className="font-bold text-slate-900 leading-tight">{user.name}</h4>
              <p className="text-xs text-slate-400 font-medium mt-0.5">{user.email}</p>
            </div>
          </div>
        </td>
        <td className="px-6 py-3.5 font-mono text-xs font-semibold text-slate-500 tracking-wide">
          {user.id}
        </td>
        <td className="px-6 py-3.5">
          <span className="px-2.5 py-1 text-xs font-semibold bg-slate-100 text-slate-600 rounded-lg border border-slate-200/50">
            {user.class}
          </span>
        </td>
        <td className="px-6 py-3.5">
          <div>
            <h5 className="font-semibold text-slate-800 leading-tight">{user.guardian}</h5>
            <p className="text-[11px] text-slate-400 font-medium mt-0.5">{user.relation}</p>
          </div>
        </td>
        <td className="px-6 py-3.5">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold shadow-sm/50 ${
            user.status === 'Active' 
              ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
              : 'bg-slate-100 text-slate-500 border border-slate-200'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-400'}`}></span>
            {user.status}
          </span>
        </td>
        <td className="px-6 py-3.5 font-medium text-slate-500 text-xs">
          {user.date}
        </td>
        <td className="px-6 py-3.5">
          <div className="flex items-center justify-center gap-3">
            <button 
              onClick={() => handleEdit(user.id)}
              className="text-slate-400 hover:text-indigo-600 transition p-1 hover:bg-slate-100 rounded-lg"
              title="Modify Record"
            >
              <i className="bi bi-pencil text-base"></i>
            </button>
            <button 
              onClick={() => handleDelete(user.id)}
              className="text-slate-400 hover:text-rose-600 transition p-1 hover:bg-rose-50 rounded-lg"
              title="Purge Record"
            >
              <i className="bi bi-trash text-base"></i>
            </button>
          </div>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="7" className="text-center py-12 text-slate-400 font-medium">
        <i className="bi bi-folder-x text-3xl block mb-2 text-slate-300"></i>
        No matching records discovered in the active workspace view.
      </td>
    </tr>
  )}
</tbody>
</table>
</div>
</section>
<AddStudentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleAddNewStudent} 
      />
</div>
)};