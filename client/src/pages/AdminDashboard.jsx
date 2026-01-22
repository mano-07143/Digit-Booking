import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Check, X, Shield, Plus, Building2, Trash2, Edit2, ListChecks } from 'lucide-react';

const AdminDashboard = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('bookings');
    const [bookings, setBookings] = useState([]);
    const [facilities, setFacilities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddFacility, setShowAddFacility] = useState(false);
    const [newFacility, setNewFacility] = useState({
        name: '',
        description: '',
        type: 'classroom',
        capacity: 0,
        location: '',
        amenities: '',
        imageUrl: '',
    });

    const config = {
        headers: {
            Authorization: `Bearer ${user.token}`,
        },
    };

    useEffect(() => {
        fetchData();
    }, [activeTab]);

    const fetchData = async () => {
        setLoading(true);
        try {
            if (activeTab === 'bookings') {
                const { data } = await axios.get('http://localhost:5000/api/bookings', config);
                setBookings(data);
            } else {
                const { data } = await axios.get('http://localhost:5000/api/facilities');
                setFacilities(data);
            }
        } catch (error) {
            console.error('Error fetching admin data', error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (id, status) => {
        let rejectionReason = '';
        if (status === 'rejected') {
            rejectionReason = window.prompt('Enter reason for rejection:');
            if (rejectionReason === null) return;
        }

        try {
            await axios.put(`http://localhost:5000/api/bookings/${id}/status`, { status, rejectionReason }, config);
            setBookings(bookings.map(b => b._id === id ? { ...b, status } : b));
        } catch (error) {
            alert('Failed to update status');
        }
    };

    const handleAddFacility = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...newFacility,
                amenities: newFacility.amenities.split(',').map(item => item.trim()),
                images: newFacility.imageUrl ? [newFacility.imageUrl] : [],
            };
            await axios.post('http://localhost:5000/api/facilities', payload, config);
            setShowAddFacility(false);
            fetchData();
            setNewFacility({ name: '', description: '', type: 'classroom', capacity: 0, location: '', amenities: '', imageUrl: '' });
        } catch (error) {
            alert('Failed to add facility');
        }
    };

    const handleDeleteFacility = async (id) => {
        if (!window.confirm('Are you sure you want to delete this facility?')) return;
        try {
            await axios.delete(`http://localhost:5000/api/facilities/${id}`, config);
            setFacilities(facilities.filter(f => f._id !== id));
        } catch (error) {
            alert('Failed to delete facility');
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 flex items-center gap-3">
                        <Shield className="h-10 w-10 text-red-600" />
                        Admin Panel
                    </h1>
                    <p className="text-gray-500 mt-2 font-medium">Manage campus resources and reservation requests.</p>
                </div>

                <div className="flex bg-gray-100 p-1.5 rounded-2xl shadow-inner">
                    <button
                        onClick={() => setActiveTab('bookings')}
                        className={`flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-black transition-all ${activeTab === 'bookings' ? 'bg-white text-black shadow-md' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                        <ListChecks className="h-4 w-4" />
                        Bookings
                    </button>
                    <button
                        onClick={() => setActiveTab('facilities')}
                        className={`flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-black transition-all ${activeTab === 'facilities' ? 'bg-white text-black shadow-md' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                        <Building2 className="h-4 w-4" />
                        Facilities
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
                </div>
            ) : activeTab === 'bookings' ? (
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-gray-50/50 border-b border-gray-100">
                                    <th className="px-6 py-5 text-left text-xs font-black text-gray-400 uppercase tracking-widest leading-relaxed">User</th>
                                    <th className="px-6 py-5 text-left text-xs font-black text-gray-400 uppercase tracking-widest leading-relaxed">Facility</th>
                                    <th className="px-6 py-5 text-left text-xs font-black text-gray-400 uppercase tracking-widest leading-relaxed">Time Slot</th>
                                    <th className="px-6 py-5 text-left text-xs font-black text-gray-400 uppercase tracking-widest leading-relaxed text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {bookings.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-20 text-center text-gray-400 font-bold uppercase tracking-widest">No requests found.</td>
                                    </tr>
                                ) : (
                                    bookings.map((booking) => (
                                        <tr key={booking._id} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="px-6 py-6">
                                                <div className="font-bold text-gray-900">{booking.user?.name}</div>
                                                <div className="text-xs text-gray-400 lowercase">{booking.user?.email}</div>
                                            </td>
                                            <td className="px-6 py-6">
                                                <div className="font-black text-red-600">{booking.facility?.name}</div>
                                                <div className="text-xs text-gray-500 mt-1 italic">{booking.purpose}</div>
                                            </td>
                                            <td className="px-6 py-6 font-medium">
                                                <div className="text-gray-900">{new Date(booking.date).toLocaleDateString()}</div>
                                                <div className="text-xs text-gray-400">{booking.startTime} - {booking.endTime}</div>
                                            </td>
                                            <td className="px-6 py-6">
                                                <div className="flex items-center justify-center gap-3">
                                                    {booking.status === 'pending' ? (
                                                        <>
                                                            <button
                                                                onClick={() => handleUpdateStatus(booking._id, 'approved')}
                                                                className="px-4 py-2 bg-green-50 text-green-600 rounded-lg text-xs font-black uppercase hover:bg-green-600 hover:text-white transition-all shadow-sm"
                                                            >
                                                                Approve
                                                            </button>
                                                            <button
                                                                onClick={() => handleUpdateStatus(booking._id, 'rejected')}
                                                                className="px-4 py-2 bg-red-50 text-red-600 rounded-lg text-xs font-black uppercase hover:bg-red-600 hover:text-white transition-all shadow-sm"
                                                            >
                                                                Reject
                                                            </button>
                                                        </>
                                                    ) : (
                                                        <span className={`text-[10px] font-black uppercase tracking-widest ${booking.status === 'approved' ? 'text-green-500' : 'text-red-500'}`}>
                                                            {booking.status}
                                                        </span>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                <div className="space-y-8">
                    <div className="flex justify-end">
                        <button
                            onClick={() => setShowAddFacility(!showAddFacility)}
                            className="flex items-center gap-2 px-8 py-4 bg-black text-white rounded-2xl font-black shadow-xl shadow-gray-200 hover:scale-105 transition-transform"
                        >
                            <Plus className="h-5 w-5" />
                            Add Facility
                        </button>
                    </div>

                    {showAddFacility && (
                        <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-2xl">
                            <h2 className="text-2xl font-black text-gray-900 mb-8 flex items-center gap-3">
                                <Building2 className="text-red-600" />
                                New Facility Setup
                            </h2>
                            <form onSubmit={handleAddFacility} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Facility Name</label>
                                    <input
                                        type="text" required
                                        className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-red-500 outline-none transition-all font-medium"
                                        value={newFacility.name}
                                        placeholder="e.g. Main Auditorium"
                                        onChange={(e) => setNewFacility({ ...newFacility, name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Facility Type</label>
                                    <select
                                        className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-red-500 outline-none transition-all font-medium appearance-none"
                                        value={newFacility.type}
                                        onChange={(e) => setNewFacility({ ...newFacility, type: e.target.value })}
                                    >
                                        <option value="classroom">Classroom</option>
                                        <option value="seminar_hall">Seminar Hall</option>
                                        <option value="auditorium">Auditorium</option>
                                        <option value="lab">Lab</option>
                                        <option value="sports_ground">Sports Ground</option>
                                        <option value="meeting_room">Meeting Room</option>
                                        <option value="auditorium_hall">Auditorium Hall</option>
                                        <option value="sports_hall">Sports Hall</option>
                                        <option value="conference_hall">Conference Hall</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Location</label>
                                    <input
                                        type="text" required
                                        className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-red-500 outline-none transition-all font-medium"
                                        value={newFacility.location}
                                        placeholder="e.g. Building A, Floor 2"
                                        onChange={(e) => setNewFacility({ ...newFacility, location: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Max Capacity</label>
                                    <input
                                        type="number" required
                                        className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-red-500 outline-none transition-all font-medium"
                                        value={newFacility.capacity}
                                        onChange={(e) => setNewFacility({ ...newFacility, capacity: parseInt(e.target.value) })}
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Detailed Description</label>
                                    <textarea
                                        rows="3" required
                                        className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-red-500 outline-none transition-all font-medium"
                                        value={newFacility.description}
                                        placeholder="Provide details about the facility..."
                                        onChange={(e) => setNewFacility({ ...newFacility, description: e.target.value })}
                                    ></textarea>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Amenities (comma separated)</label>
                                    <input
                                        type="text" placeholder="Projector, AC, Wi-Fi, Sound System..."
                                        className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-red-500 outline-none transition-all font-medium"
                                        value={newFacility.amenities}
                                        onChange={(e) => setNewFacility({ ...newFacility, amenities: e.target.value })}
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Image URL</label>
                                    <input
                                        type="text" placeholder="https://example.com/image.jpg"
                                        className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-red-500 outline-none transition-all font-medium"
                                        value={newFacility.imageUrl}
                                        onChange={(e) => setNewFacility({ ...newFacility, imageUrl: e.target.value })}
                                    />
                                </div>
                                <div className="md:col-span-2 flex justify-end gap-4 mt-6">
                                    <button
                                        type="button"
                                        onClick={() => setShowAddFacility(false)}
                                        className="px-8 py-4 text-gray-400 font-black uppercase tracking-widest hover:text-gray-900 transition-all"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-12 py-4 bg-black text-white font-black uppercase tracking-widest rounded-2xl shadow-xl hover:bg-gray-900 transition-all hover:scale-105"
                                    >
                                        Save Facility
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {facilities.map(f => (
                            <div key={f._id} className="bg-white p-8 rounded-3xl border border-gray-50 shadow-sm flex flex-col group hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="relative">
                                        {f.images && f.images.length > 0 ? (
                                            <img src={f.images[0]} alt={f.name} className="h-16 w-24 object-cover rounded-xl shadow-sm border border-gray-100" />
                                        ) : (
                                            <div className="p-4 bg-red-50 rounded-2xl group-hover:bg-red-600 transition-colors duration-300">
                                                <Building2 className="h-8 w-8 text-red-600 group-hover:text-white" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex gap-2">
                                        <button onClick={() => handleDeleteFacility(f._id)} className="p-2 text-gray-300 hover:text-red-500 transition-colors"><Trash2 className="h-5 w-5" /></button>
                                    </div>
                                </div>
                                <h3 className="text-xl font-black text-gray-900 group-hover:text-red-600 transition-colors">{f.name}</h3>
                                <p className="text-sm text-gray-500 mt-3 line-clamp-2 italic font-medium">{f.description}</p>
                                <div className="mt-8 pt-6 border-t border-gray-50 flex items-center justify-between">
                                    <div className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{f.type}</div>
                                    <div className="text-[10px] font-black text-white bg-black px-3 py-1.5 rounded-lg uppercase tracking-widest">
                                        Cap: {f.capacity}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
