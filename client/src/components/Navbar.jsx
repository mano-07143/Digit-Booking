import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Shield, LogOut, UserPlus, LogIn } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="creative-nav z-[100]">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                {/* Unique Logo Section */}
                <Link to="/" className="flex items-center gap-1 group">
                    <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center rotate-3 group-hover:rotate-12 transition-transform duration-500 shadow-lg shadow-red-600/30">

                    </div>
                    <span className="text-2xl font-black tracking-tighter">
                        <span className="text-white">CAMPUS  </span>
                        <span className="text-red-600">BOOKING</span>
                    </span>
                </Link>

                {/* Navigation Links */}
                <div className="hidden md:flex items-center gap-2">
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/facilities" className="nav-link">Facilities</Link>

                    {user ? (
                        <div className="flex items-center ml-6 gap-3 border-l border-gray-800 pl-6">
                            <Link to="/dashboard" className="nav-link flex items-center gap-2">
                                <LayoutDashboard className="h-4 w-4" />
                                Dashboard
                            </Link>
                            {user.role === 'admin' && (
                                <Link to="/admin" className="nav-link text-red-500 flex items-center gap-2 border border-red-500/20 rounded-xl px-4 py-1.5 hover:bg-red-500/10">
                                    <Shield className="h-4 w-4" />
                                    Admin
                                </Link>
                            )}
                            <button
                                onClick={handleLogout}
                                className="ml-4 btn-logout-creative"
                            >
                                <LogOut className="h-4 w-4" />
                                Logout
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center ml-6 gap-6 pl-6 border-l border-gray-800">
                            <Link to="/login" className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-green-600 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-yellow-400/20">
                                <LogIn className="h-4 w-4" />
                                Login
                            </Link>
                            <Link to="/register" className="btn-creative flex items-center gap-2">
                                <UserPlus className="h-4 w-4" />
                                Register
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
