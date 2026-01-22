import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Zap } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section with Background */}
            <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
                {/* Background Image with Overlay */}
                <div
                    className="absolute inset-0 z-0 scale-105 animate-float opacity-90"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2000&auto=format&fit=crop')`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-white/10 dark:to-slate-900/10"></div>
                </div>

                {/* Hero Content */}
                <div className="relative z-10 max-w-7xl mx-auto px-4 text-center animate-fade-up pt-20">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-float shadow-lg">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <span className="text-xs font-black uppercase tracking-widest text-gray-900">Premium Campus Experience</span>
                    </div>

                    <h1 className="text-6xl md:text-9xl font-black mb-6 text-white leading-[0.9] tracking-tighter drop-shadow-2xl font-sans">
                        ELEVATE YOUR <br />
                        <span className="text-red-600">CAMPUS</span> LIFE
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-2xl mx-auto font-cursive">
                        The ultimate platform to book elite Auditorium Halls, Sports Grounds, and Executive Conference Rooms.
                    </p>

                    <div className="flex flex-wrap justify-center gap-6">
                        <Link
                            to="/facilities"
                            className="group px-12 py-5 bg-red-600 text-white font-black rounded-2xl hover:bg-red-700 transition-all shadow-2xl shadow-red-500/40 hover:scale-115 flex items-center gap-3"
                        >
                            Book Facilities
                            <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform" />
                        </Link>
                        <Link
                            to="/register"
                            className="px-12 py-5 bg-black text-white font-black rounded-2xl hover:bg-gray-900 transition-all hover:scale-105 shadow-xl"
                        >
                            Get Access Now
                        </Link>
                    </div>

                    {/* Features/Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
                        {[
                            { icon: ShieldCheck, title: "Secure Booking", desc: "Instant approval workflows" },
                            { icon: Zap, title: "Real-time Access", desc: "View live availability 24/7" },
                            { icon: Star, title: "Elite Spaces", desc: "Premium venues for every event" }
                        ].map((item, idx) => (
                            <div key={idx} className="glass p-8 rounded-3xl hover:bg-white/20 transition-all text-left">
                                <item.icon className="h-10 w-10 text-red-600 mb-4" />
                                <h3 className="text-xl font-black text-gray-900 mb-2 leading-none">{item.title}</h3>
                                <p className="text-gray-600 text-sm font-medium">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
