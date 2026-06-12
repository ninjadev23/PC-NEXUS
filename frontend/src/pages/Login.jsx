import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, AlertTriangle, Eye, EyeOff } from 'lucide-react';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            await login(username, password);
            navigate('/');
        } catch (err) {
            const status = err.response?.status;
            if (status === 401 || status === 400) {
                setError('Usuario o contraseña incorrectos. Verifica tus credenciales.');
            } else if (!err.response) {
                setError('No se pudo conectar al servidor. Intenta de nuevo más tarde.');
            } else {
                setError(err.response?.data?.detail || 'Ocurrió un error inesperado.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[75vh] px-4">
            <div className="w-full max-w-md">
                <form onSubmit={handleSubmit} className="glass-panel relative overflow-hidden" style={{ padding: 0 }}>
                    {/* Top accent bar */}
                    <div className="h-1.5 w-full bg-gradient-to-r from-[#52ff33] via-[#33ffaa] to-[#52ff33]"></div>

                    <div className="p-8 md:p-10">
                        {/* Icon and Title */}
                        <div className="flex flex-col items-center mb-8">
                            <div className="w-16 h-16 rounded-2xl bg-[#52ff33]/10 border border-[#52ff33]/30 flex items-center justify-center mb-5 shadow-[0_0_25px_rgba(82,255,51,0.15)]">
                                <LogIn className="text-[#52ff33]" size={28} />
                            </div>
                            <h2 className="text-3xl font-extrabold portal-text tracking-tight">Iniciar Sesión</h2>
                            <p className="text-gray-500 text-sm mt-2">Accede a tu cuenta del Consejo</p>
                        </div>

                        {/* Error Alert */}
                        {error && (
                            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 animate-fade-in">
                                <AlertTriangle className="text-red-400 shrink-0 mt-0.5" size={20} />
                                <p className="text-red-300 text-sm leading-relaxed">{error}</p>
                            </div>
                        )}

                        {/* Username Input */}
                        <div className="mb-5">
                            <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Usuario</label>
                            <input
                                type="text"
                                className="w-full bg-gray-900/60 border-2 border-gray-700/50 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 transition-all duration-300 focus:outline-none focus:border-[#52ff33] focus:shadow-[0_0_15px_rgba(82,255,51,0.15)] focus:bg-gray-900/80 hover:border-gray-600"
                                placeholder="Tu nombre de usuario"
                                value={username}
                                onChange={e => { setUsername(e.target.value); setError(''); }}
                                required
                                autoComplete="username"
                            />
                        </div>

                        {/* Password Input */}
                        <div className="mb-7">
                            <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Contraseña</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    className="w-full bg-gray-900/60 border-2 border-gray-700/50 rounded-xl px-4 py-3.5 pr-12 text-white placeholder-gray-600 transition-all duration-300 focus:outline-none focus:border-[#52ff33] focus:shadow-[0_0_15px_rgba(82,255,51,0.15)] focus:bg-gray-900/80 hover:border-gray-600"
                                    placeholder="Tu contraseña"
                                    value={password}
                                    onChange={e => { setPassword(e.target.value); setError(''); }}
                                    required
                                    autoComplete="current-password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#52ff33] transition-colors p-1"
                                    tabIndex={-1}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-[#52ff33] text-black font-bold py-4 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(82,255,51,0.4)] hover:bg-[#3be020] hover:shadow-[0_0_30px_rgba(82,255,51,0.6)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2 text-lg"
                        >
                            {isLoading ? (
                                <div className="w-6 h-6 border-3 border-black/30 border-t-black rounded-full animate-spin"></div>
                            ) : (
                                <>Entrar al Portal</>
                            )}
                        </button>

                        {/* Link to Register */}
                        <p className="text-center text-gray-500 text-sm mt-6">
                            ¿No tienes cuenta?{' '}
                            <Link to="/register" className="text-[#52ff33] hover:text-[#3be020] font-semibold transition-colors hover:underline">
                                Únete al Consejo
                            </Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
