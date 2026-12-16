import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const UNAVAILABLE_STATUSES = ['BOOKED', 'UNDER_MAINTENANCE', 'OUT_OF_SERVICE', 'RETIRED'];
const EquipmentList = () => {

  const { user } = useContext(AuthContext);
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  
  // Modal states
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // Waitlist state
  const [joiningId, setJoiningId]         = useState(null);   // equipment id currently joining
  const [myWaitlistIds, setMyWaitlistIds] = useState(new Set()); // equipment ids already on waitlist
  const [waitlistToast, setWaitlistToast] = useState('');      // toast message

  const navigate = useNavigate();

  // Form states
  const [formData, setFormData] = useState({
    name: '', category: '', description: '', manufacturer: '', modelNumber: '',
    serialNumber: '', purchaseDate: '', department: '', institution: '',
    quantity: 1, status: 'AVAILABLE'
  });

  const fetchEquipment = async () => {
    setLoading(true);
    try {
      const response = await api.get('/equipment');
      setEquipment(response.data);
    } catch (err) {
      setError('Failed to fetch equipment data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEquipment();
  }, []);

  // Load researcher's existing waitlist entries to know which equipment is already joined
  useEffect(() => {
    if (user?.role === 'RESEARCHER') {
      api.get('/waitlist/my')
        .then(res => {
          setMyWaitlistIds(new Set(res.data.map(e => String(e.equipmentId))));
        })
        .catch(() => {});
    }
  }, [user]);

  const showToast = useCallback((msg) => {
    setWaitlistToast(msg);
    setTimeout(() => setWaitlistToast(''), 4000);
  }, []);

  const handleJoinWaitlist = async (item) => {
    setJoiningId(item.id);
    try {
      await api.post('/waitlist', { equipmentId: item.id });
      setMyWaitlistIds(prev => new Set([...prev, String(item.id)]));
      showToast(`✓ Joined waitlist for "${item.name}". You'll be notified when it's available.`);
    } catch (err) {
      const msg = err.response?.data?.message || '';
      if (msg.toLowerCase().includes('already')) {
        setMyWaitlistIds(prev => new Set([...prev, String(item.id)]));
        showToast(`You are already on the waitlist for "${item.name}".`);
      } else {
        showToast(`Failed to join waitlist: ${msg || 'please try again.'}`);
      }
    } finally {
      setJoiningId(null);
    }
  };

  // Handlers
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/equipment', formData);
      setIsAddOpen(false);
      fetchEquipment();
      resetForm();
    } catch (err) {
      alert(err.response?.data?.message || 'Error adding equipment');
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();

    try {

      if (user.role === "LAB_TECHNICIAN") {

        await api.put(
            `/equipment/${selectedItem.id}/status?status=${formData.status}`
        );

      } else {

        await api.put(
            `/equipment/${selectedItem.id}`,
            formData
        );

      }

      setIsEditOpen(false);
      fetchEquipment();
      resetForm();

    } catch (err) {

      alert(err.response?.data?.message || "Error updating equipment");

    }
  };

  const handleDeleteConfirm = async () => {
    try {
      await api.delete(`/equipment/${selectedItem.id}`);
      setIsDeleteOpen(false);
      fetchEquipment();
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting equipment');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '', category: '', description: '', manufacturer: '', modelNumber: '',
      serialNumber: '', purchaseDate: '', department: '', institution: '',
      quantity: 1, status: 'AVAILABLE'
    });
    setSelectedItem(null);
  };

  const openEditModal = (item) => {
    setSelectedItem(item);
    setFormData({
      name: item.name || '', category: item.category || '', description: item.description || '',
      manufacturer: item.manufacturer || '', modelNumber: item.modelNumber || '',
      serialNumber: item.serialNumber || '', purchaseDate: item.purchaseDate || '',
      department: item.department || '', institution: item.institution || '',
      quantity: item.quantity || 1, status: item.status || 'AVAILABLE'
    });
    setIsEditOpen(true);
  };

  const openDeleteModal = (item) => {
    setSelectedItem(item);
    setIsDeleteOpen(true);
  };

  // Filtering
  const filteredEquipment = equipment.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                          (item.manufacturer && item.manufacturer.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = statusFilter ? item.status === statusFilter : true;
    const matchesDept = departmentFilter ? item.department === departmentFilter : true;
    return matchesSearch && matchesStatus && matchesDept;
  });

  // Unique departments for filter dropdown
  const departments = [...new Set(equipment.map(item => item.department).filter(Boolean))];

  return (
    <div className="min-h-screen bg-white text-slate-900 p-6 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header & Actions */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Equipment Inventory</h1>
            <p className="text-slate-500 mt-1">Manage and track all laboratory resources.</p>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">

            {user.role !== "LAB_TECHNICIAN" && (
                <button
                    onClick={() => {
                      resetForm();
                      setIsAddOpen(true);
                    }}
                    className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 transition shadow-lg shadow-purple-500/20 font-medium text-sm w-full md:w-auto text-white"
                >
                  + Add Equipment
                </button>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-6 flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input 
              type="text" placeholder="Search by name or manufacturer..." 
              value={search} onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
            />
          </div>
          <div className="w-full md:w-48">
            <select 
              value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
            >
              <option value="">All Statuses</option>
              <option value="AVAILABLE">Available</option>
              <option value="BOOKED">Booked</option>
              <option value="UNDER_MAINTENANCE">Under Maintenance</option>
              <option value="OUT_OF_SERVICE">Out of Service</option>
              <option value="RETIRED">Retired</option>
            </select>
          </div>
          <div className="w-full md:w-48">
            <select 
              value={departmentFilter} onChange={(e) => setDepartmentFilter(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
            >
              <option value="">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Equipment List */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xl">
          {loading ? (
            <div className="p-12 text-center text-slate-500">Loading inventory...</div>
          ) : error ? (
            <div className="p-12 text-center text-red-600">{error}</div>
          ) : filteredEquipment.length === 0 ? (
            <div className="p-12 text-center text-slate-500">No equipment found matching criteria.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse whitespace-nowrap">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Name</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Category</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Department / Inst.</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Manufacturer</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Avail / Total</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredEquipment.map(item => (
                    <tr key={item.id} className="hover:bg-slate-50 transition">
                      <td className="px-6 py-4 font-medium">
                        <Link to={`/equipment/${item.id}`} className="hover:text-purple-600 transition">{item.name}</Link>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">{item.category}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {item.department || '-'} <span className="text-slate-400">/</span> {item.institution || '-'}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">{item.manufacturer || '-'}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {item.availableQuantity != null
                          ? <span>
                              <span className={item.availableQuantity === 0 ? 'text-red-600 font-medium' : 'text-emerald-700 font-medium'}>
                                {item.availableQuantity}
                              </span>
                              <span className="text-slate-400"> / {item.quantity}</span>
                            </span>
                          : item.quantity}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 text-xs font-medium rounded-full border 
                          ${item.status === 'AVAILABLE' ? 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20' : 
                            item.status === 'UNDER_MAINTENANCE' ? 'bg-amber-500/10 text-amber-700 border-amber-500/20' : 
                            'bg-gray-500/10 text-slate-500 border-slate-300'}`}>
                          {item.status.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">

                          {/* RESEARCHER — Join Waitlist for unavailable equipment */}
                          {user.role === 'RESEARCHER' && UNAVAILABLE_STATUSES.includes(item.status) && (
                            myWaitlistIds.has(String(item.id)) ? (
                              <span className="text-xs px-3 py-1.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 font-medium">
                                ✓ On Waitlist
                              </span>
                            ) : (
                              <button
                                id={`join-waitlist-${item.id}`}
                                onClick={() => handleJoinWaitlist(item)}
                                disabled={joiningId === item.id}
                                className="text-amber-700 hover:text-amber-700 text-xs px-3 py-1.5 rounded bg-amber-500/5 border border-amber-500/20 hover:bg-amber-500/10 transition disabled:opacity-50 disabled:cursor-not-allowed font-medium flex items-center gap-1"
                              >
                                {joiningId === item.id ? (
                                  <>
                                    <div className="w-3 h-3 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
                                    Joining…
                                  </>
                                ) : (
                                  <>+ Waitlist</>
                                )}
                              </button>
                            )
                          )}

                          {/* LAB_TECHNICIAN — Status update only */}
                          {user.role === 'LAB_TECHNICIAN' && (
                            <button
                              onClick={() => openEditModal(item)}
                              className="text-amber-700 hover:text-amber-700 text-sm"
                            >
                              Update Status
                            </button>
                          )}

                          {/* Admin/Manager roles — Edit + Delete */}
                          {user.role !== 'LAB_TECHNICIAN' && user.role !== 'RESEARCHER' && (
                            <>
                              <button
                                onClick={() => openEditModal(item)}
                                className="text-purple-600 hover:text-purple-600 text-sm"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => openDeleteModal(item)}
                                className="text-red-600 hover:text-red-600 text-sm"
                              >
                                Delete
                              </button>
                            </>
                          )}

                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Waitlist Toast Notification */}
      {waitlistToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 shadow-2xl flex items-center gap-3 max-w-md w-full mx-4 animate-fade-in">
          <svg className="w-4 h-4 text-emerald-700 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="flex-1">{waitlistToast}</span>
          <button onClick={() => setWaitlistToast('')} className="text-slate-500 hover:text-slate-900 transition">✕</button>
        </div>
      )}

      {/* --- MODALS --- */}
      {/* Add / Edit Form Modal */}
      {(isAddOpen || isEditOpen) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 w-full max-w-2xl shadow-2xl my-8">
            <h2 className="text-xl font-bold mb-6">{isEditOpen ? 'Edit Equipment' : 'Add New Equipment'}</h2>

            <form onSubmit={isEditOpen ? handleEditSubmit : handleAddSubmit} className="space-y-4">

              {user.role === "LAB_TECHNICIAN" && isEditOpen ? (

                  <div>

                    <label className="block text-sm text-slate-500 mb-1">
                      Equipment Status
                    </label>

                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleInputChange}
                        className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="AVAILABLE">Available</option>
                      <option value="BOOKED">Booked</option>
                      <option value="UNDER_MAINTENANCE">Under Maintenance</option>
                      <option value="OUT_OF_SERVICE">Out of Service</option>
                      <option value="RETIRED">Retired</option>
                    </select>

                  </div>

              ) : (

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    <div>
                      <label className="block text-sm text-slate-500 mb-1">Name *</label>
                      <input
                          required
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-purple-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-slate-500 mb-1">Category *</label>
                      <input
                          required
                          name="category"
                          value={formData.category}
                          onChange={handleInputChange}
                          className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-purple-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-slate-500 mb-1">Manufacturer</label>
                      <input
                          name="manufacturer"
                          value={formData.manufacturer}
                          onChange={handleInputChange}
                          className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-purple-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-slate-500 mb-1">Quantity *</label>
                      <input
                          required
                          type="number"
                          min="1"
                          name="quantity"
                          value={formData.quantity}
                          onChange={handleInputChange}
                          className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-purple-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-slate-500 mb-1">Department</label>
                      <input
                          name="department"
                          value={formData.department}
                          onChange={handleInputChange}
                          className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-purple-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-slate-500 mb-1">Institution</label>
                      <input
                          name="institution"
                          value={formData.institution}
                          onChange={handleInputChange}
                          className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-purple-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-slate-500 mb-1">Status *</label>
                      <select
                          name="status"
                          value={formData.status}
                          onChange={handleInputChange}
                          className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-purple-500"
                      >
                        <option value="AVAILABLE">Available</option>
                        <option value="BOOKED">Booked</option>
                        <option value="UNDER_MAINTENANCE">Under Maintenance</option>
                        <option value="OUT_OF_SERVICE">Out of Service</option>
                        <option value="RETIRED">Retired</option>
                      </select>
                    </div>

                  </div>

              )}

              <div className="flex justify-end gap-3 pt-6 border-t border-slate-200 mt-6">

                <button
                    type="button"
                    onClick={() => {
                      setIsAddOpen(false);
                      setIsEditOpen(false);
                    }}
                    className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-100 text-sm transition"
                >
                  Cancel
                </button>

                <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-sm font-medium transition shadow-lg shadow-purple-500/20 text-white"
                >
                  {user.role === "LAB_TECHNICIAN"
                      ? "Update Status"
                      : "Save Equipment"}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 w-full max-w-sm shadow-2xl text-center">
            <div className="mx-auto w-12 h-12 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            </div>
            <h3 className="text-lg font-bold mb-2">Delete Equipment</h3>
            <p className="text-sm text-slate-500 mb-6">Are you sure you want to delete <span className="text-slate-900 font-medium">{selectedItem?.name}</span>? This action cannot be undone.</p>
            <div className="flex justify-center gap-3">
              <button onClick={() => setIsDeleteOpen(false)} className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-100 text-sm transition">Cancel</button>
              <button onClick={handleDeleteConfirm} className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-sm font-medium transition shadow-lg shadow-red-500/20 text-white">Yes, Delete</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default EquipmentList;
