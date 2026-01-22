import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Calendar, Clock, MapPin, Users, CheckCircle2, ChevronLeft, Building2, Send } from 'lucide-react';

const FacilityDetails = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [facility, setFacility] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingData, setBookingData] = useState({
        date: '',
        startTime: '',
        endTime: '',
        purpose: '',
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [agreed, setAgreed] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const fetchFacility = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/facilities/${id}`);
                setFacility(data);
            } catch (error) {
                console.error('Error fetching facility', error);
            } finally {
                setLoading(false);
            }
        };
        fetchFacility();
    }, [id]);

    const handleBooking = async (e) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            await axios.post('http://localhost:5000/api/bookings', {
                ...bookingData,
                facility: id,
            }, config);

            setSuccess(true);
            setTimeout(() => navigate('/dashboard'), 2000);
        } catch (err) {
            console.error('Booking Error:', err);
            const msg = err.response?.data?.message || err.message || 'Booking failed. Please try again.';
            setError(msg);
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
    );

    if (!facility) return <div className="text-center text-gray-500 py-20">Facility not found.</div>;

    return (
        <div className="max-w-6xl mx-auto">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-gray-500 hover:text-primary-600 font-medium mb-8 transition-colors"
            >
                <ChevronLeft className="h-5 w-5" />
                Back to Results
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Left Content */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
                        <div className="h-96 bg-gray-100 relative">
                            {facility.images && facility.images.length > 0 ? (
                                <img src={facility.images[0]} alt={facility.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-primary-50">
                                    <Building2 className="h-20 w-20 text-primary-100" />
                                </div>
                            )}
                        </div>
                        <div className="p-8">
                            <div className="flex flex-wrap items-center gap-2 mb-4">
                                <span className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                    {facility.type?.replace('_', ' ') || 'FACILITY'}
                                </span>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${facility.isAvailable ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                                    {facility.isAvailable ? 'Available' : 'Maintenance'}
                                </span>
                            </div>
                            <h1 className="text-4xl font-extrabold text-gray-800 mb-4">{facility.name}</h1>
                            <div className="flex flex-wrap items-center gap-6 text-gray-500 mb-8 border-b border-gray-50 pb-8">
                                <div className="flex items-center gap-2">
                                    <MapPin className="h-5 w-5 text-primary-500" />
                                    <span className="font-medium">{facility.location}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Users className="h-5 w-5 text-primary-500" />
                                    <span className="font-medium">Capacity: {facility.capacity} People</span>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-800 mb-3">About this facility</h3>
                                    <p className="text-gray-600 leading-relaxed">{facility.description}</p>
                                </div>

                                <div>
                                    <h3 className="text-xl font-bold text-gray-800 mb-4">Amenities</h3>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                        {facility.amenities.map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-2 text-gray-600">
                                                <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                                                <span className="text-sm font-medium">{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar - Booking Form */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 sticky top-24">
                        <h3 className="text-2xl font-bold text-gray-800 mb-6">Create Booking</h3>

                        {success ? (
                            <div className="text-center py-8">
                                <div className="bg-green-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                    <CheckCircle2 className="h-8 w-8 text-green-600" />
                                </div>
                                <h4 className="text-xl font-bold text-gray-800 mb-2">Booking Success!</h4>
                                <p className="text-gray-500">Redirecting to your dashboard...</p>
                            </div>
                        ) : (
                            <form onSubmit={handleBooking} className="space-y-5">
                                {error && (
                                    <div className="bg-red-50 text-red-600 p-3 rounded-xl text-xs font-medium border border-red-100">
                                        {error}
                                    </div>
                                )}

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Select Date</label>
                                    <div className="relative">
                                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                        <input
                                            type="date"
                                            required
                                            min={new Date().toISOString().split('T')[0]}
                                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-gray-700 transition-all font-medium"
                                            value={bookingData.date}
                                            onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Start Time</label>
                                        <div className="relative">
                                            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                            <input
                                                type="time"
                                                required
                                                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-gray-700 transition-all font-medium"
                                                value={bookingData.startTime}
                                                onChange={(e) => setBookingData({ ...bookingData, startTime: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">End Time</label>
                                        <div className="relative">
                                            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                            <input
                                                type="time"
                                                required
                                                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-gray-700 transition-all font-medium"
                                                value={bookingData.endTime}
                                                onChange={(e) => setBookingData({ ...bookingData, endTime: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Purpose of Booking</label>
                                    <textarea
                                        rows="3"
                                        required
                                        placeholder="e.g. Club Meeting, Workshop, Study Session..."
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-gray-700 transition-all font-medium resize-none"
                                        value={bookingData.purpose}
                                        onChange={(e) => setBookingData({ ...bookingData, purpose: e.target.value })}
                                    ></textarea>
                                </div>

                                <div className="p-4 bg-primary-50 rounded-2xl flex items-start gap-3">
                                    <input
                                        type="checkbox"
                                        id="agree"
                                        className="mt-1 h-4 w-4 accent-primary-600 focus:ring-primary-500 border-gray-300 rounded cursor-pointer"
                                        checked={agreed}
                                        onChange={(e) => setAgreed(e.target.checked)}
                                    />
                                    <label htmlFor="agree" className="text-xs text-primary-700 font-medium leading-relaxed cursor-pointer">
                                        By submitting, you agree to follow the campus facility guidelines and maintain the decorum of the assigned space.
                                    </label>
                                </div>

                                <button
                                    type="submit"
                                    disabled={submitting || facility.isAvailable === false || !agreed}
                                    className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white font-extrabold rounded-2xl shadow-lg shadow-primary-200 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    <Send className="h-5 w-5" />
                                    {submitting ? 'Processing...' : 'Request Reservation'}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FacilityDetails;
