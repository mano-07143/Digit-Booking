import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { MapPin, Building2, Users, ArrowRight } from 'lucide-react';

const Facilities = () => {
    const [facilities, setFacilities] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFacilities = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/facilities');
                setFacilities(data);
            } catch (error) {
                console.error('Error fetching facilities', error);
            } finally {
                setLoading(false);
            }
        };
        fetchFacilities();
    }, []);

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-12 text-center">Available Facilities</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                {facilities.length > 0 ? (
                    facilities.map((facility) => (
                        <div key={facility._id} className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-2xl hover:-translate-y-4 transition-all duration-500 group">
                            <div className="h-72 bg-gray-100 relative overflow-hidden">
                                {facility.images && facility.images.length > 0 ? (
                                    <img src={facility.images[0]} alt={facility.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-red-50">
                                        <Building2 className="h-20 w-20 text-red-200" />
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="absolute top-6 left-6">
                                    <span className="bg-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] text-red-600 shadow-xl border border-red-50">
                                        {facility.type?.replace('_', ' ') || 'Facility'}
                                    </span>
                                </div>
                                <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                    <p className="text-white text-xs font-medium leading-relaxed line-clamp-2">
                                        {facility.description}
                                    </p>
                                </div>
                            </div>

                            <div className="p-10 flex flex-col flex-grow">
                                <h3 className="text-2xl font-black text-gray-900 mb-4 group-hover:text-red-600 transition-colors uppercase tracking-tight">{facility.name}</h3>
                                <div className="space-y-4 mb-10 text-gray-500 flex-grow">
                                    <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-gray-400">
                                        <MapPin className="h-4 w-4 text-red-600" />
                                        <span>{facility.location}</span>
                                    </div>
                                </div>

                                <div className="pt-8 border-t border-gray-50 flex items-center justify-between">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Max Capacity</span>
                                        <div className="flex items-center gap-2">
                                            <Users className="h-4 w-4 text-gray-900" />
                                            <span className="text-lg font-black text-gray-900">{facility.capacity}</span>
                                        </div>
                                    </div>
                                    <Link
                                        to={`/facility/${facility._id}`}
                                        className="inline-flex items-center justify-center w-14 h-14 bg-gray-900 text-white rounded-2xl hover:bg-black hover:w-40 group/btn transition-all duration-500 shadow-xl overflow-hidden"
                                    >
                                        <span className="absolute left-1/2 -translate-x-1/2 group-hover/btn:translate-x-[-120%] opacity-100 group-hover/btn:opacity-0 transition-all">
                                            <ArrowRight className="h-6 w-6" />
                                        </span>
                                        <span className="absolute whitespace-nowrap opacity-0 group-hover/btn:opacity-100 font-black text-xs uppercase tracking-widest transition-all">
                                            Book Space
                                        </span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full text-center py-32 bg-white rounded-[3rem] border border-gray-100 shadow-inner">
                        <Building2 className="h-24 w-24 text-gray-100 mx-auto mb-6" />
                        <p className="text-gray-300 font-black text-2xl uppercase tracking-[0.3em]">Vault is Empty</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Facilities;
