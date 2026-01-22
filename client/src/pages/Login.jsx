import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(email, password);
            navigate('/');
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
            <div className="w-full max-w-md bg-white rounded-3xl shadow-sm border-2 border-black p-10">
                <div className="flex flex-col items-center mb-10 text-center">
                    <div className="text-3xl font-black mb-2 tracking-tighter">
                        <span className="text-red-600">Campus</span>
                        <span className="text-black">Booking</span>
                    </div>
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Welcome Back</p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-xl text-xs font-black uppercase tracking-widest mb-8 border border-red-100">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300" />
                            <input
                                type="email"
                                required
                                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-red-500 outline-none text-gray-900 transition-all font-medium"
                                placeholder="Ex: mano@campus.edu"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300" />
                            <input
                                type="password"
                                required
                                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-red-500 outline-none text-gray-900 transition-all font-medium"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 bg-black text-white font-black uppercase tracking-widest rounded-2xl shadow-xl hover:bg-gray-900 transition-all disabled:opacity-70 flex items-center justify-center gap-2 mt-4 hover:scale-[1.02]"
                    >
                        {loading ? 'Verifying...' : 'Sign In'}
                    </button>
                </form>

                <p className="mt-10 text-center text-gray-400 text-xs font-black uppercase tracking-widest">
                    New here? {' '}
                    <Link to="/register" className="text-red-600 hover:underline">
                        Register for access
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
