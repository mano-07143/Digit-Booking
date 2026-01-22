import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, CheckCircle, XCircle, Clock4, Trash2 } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMyBookings = async () => {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                };
                const { data } = await axios.get('http://localhost:5000/api/bookings/mybookings', config);
                setBookings(data);
            } catch (error) {
                console.error('Error fetching bookings', error);
            } finally {
                setLoading(false);
            }
        };
        fetchMyBookings();
    }, [user.token]);

    const handleCancel = async (id) => {
        if (!window.confirm('Are you sure you want to cancel this booking?')) return;
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            await axios.put(`http://localhost:5000/api/bookings/${id}/cancel`, {}, config);
            setBookings(bookings.map(b => b._id === id ? { ...b, status: 'cancelled' } : b));
        } catch (error) {
            alert('Failed to cancel booking');
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'approved': return 'text-green-600';
            case 'rejected': return 'text-red-600';
            case 'cancelled': return 'text-gray-400';
            default: return 'text-yellow-600';
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">
            <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-6">Dashboard</h1>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome, {user.name}!</h2>
                    <p className="text-gray-500 mb-6 font-medium uppercase tracking-wider text-sm">Role: {user.role}</p>

                    <div className="space-y-4">
                        <h3 className="text-lg font-bold text-gray-800">Quick Actions</h3>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                to="/"
                                className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
                            >
                                Book a Facility
                            </Link>
                            <button
                                onClick={() => document.getElementById('my-bookings')?.scrollIntoView({ behavior: 'smooth' })}
                                className="px-6 py-2.5 bg-white text-gray-600 font-bold rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                            >
                                View My Bookings
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div id="my-bookings" className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900">Recent Bookings</h2>
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-100 font-bold text-gray-400 text-xs uppercase tracking-widest">
                                    <th className="px-6 py-4">Facility</th>
                                    <th className="px-6 py-4">Date & Time</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {bookings.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-10 text-center text-gray-400 font-medium">No bookings found.</td>
                                    </tr>
                                ) : (
                                    bookings.map((booking) => (
                                        <tr key={booking._id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-gray-800">{booking.facility?.name}</div>
                                                <div className="text-xs text-gray-500">{booking.facility?.location}</div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                <div>{new Date(booking.date).toLocaleDateString()}</div>
                                                <div className="text-xs text-gray-400">{booking.startTime} - {booking.endTime}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`text-xs font-bold uppercase ${getStatusColor(booking.status)}`}>
                                                    {booking.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                {booking.status === 'pending' && (
                                                    <button
                                                        onClick={() => handleCancel(booking._id)}
                                                        className="text-red-500 hover:text-red-700 font-bold text-xs uppercase"
                                                    >
                                                        Cancel
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
