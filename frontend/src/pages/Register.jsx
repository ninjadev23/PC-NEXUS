import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, AlertTriangle, Eye, EyeOff, CheckCircle } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = e => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            await axios.post('http://127.0.0.1:8000/api/users/register/', formData);
            navigate('/login');
        } catch (err) {
            const data = err.response?.data;
            if (data) {
                // Django REST returns field errors as objects like { username: ["..."], email: ["..."] }
                const messages = [];
                if (typeof data === 'object' && !Array.isArray(data)) {
                    for (const key of Object.keys(data)) {
                        const vals = Array.isArray(data[key]) ? data[key] : [data[key]];
                        vals.forEach(v => messages.push(typeof v === 'string' ? v : JSON.stringify(v)));
                    }
                }
                setError(messages.length > 0 ? messages.join(' ') : 'Error al registrar. Verifica tus datos.');
            } else if (!err.response) {
                setError('No se pudo conectar al servidor. Intenta de nuevo más tarde.');
            } else {
                setError('Ocurrió un error inesperado.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    // Password strength indicator
    const getPasswordStrength = (pwd) => {
        if (!pwd) return { level: 0, label: '', color: '' };
        let score = 0;
        if (pwd.length >= 6) score++;
        if (pwd.length >= 10) score++;
        if (/[A-Z]/.test(pwd)) score++;
        if (/[0-9]/.test(pwd)) score++;
        if (/[^A-Za-z0-9]/.test(pwd)) score++;

        if (score <= 1) return { level: 1, label: 'Débil', color: '#ef4444' };
        if (score <= 2) return { level: 2, label: 'Regular', color: '#f59e0b' };
        if (score <= 3) return { level: 3, label: 'Buena', color: '#eab308' };
        if (score <= 4) return { level: 4, label: 'Fuerte', color: '#52ff33' };
        return { level: 5, label: 'Excelente', color: '#52ff33' };
    };

    const strength = getPasswordStrength(formData.password);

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
                                <UserPlus className="text-[#52ff33]" size={28} />
                            </div>
                            <h2 className="text-3xl font-extrabold portal-text tracking-tight">Unirse al Consejo</h2>
                            <p className="text-gray-500 text-sm mt-2">Crea tu cuenta y únete a la comunidad</p>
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
                                name="username"
                                className="w-full bg-gray-900/60 border-2 border-gray-700/50 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 transition-all duration-300 focus:outline-none focus:border-[#52ff33] focus:shadow-[0_0_15px_rgba(82,255,51,0.15)] focus:bg-gray-900/80 hover:border-gray-600"
                                placeholder="Elige un nombre único"
                                value={formData.username}
                                onChange={handleChange}
                                required
                                autoComplete="username"
                            />
                        </div>

                        {/* Email Input */}
                        <div className="mb-5">
                            <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Correo Electrónico</label>
                            <input
                                type="email"
                                name="email"
                                className="w-full bg-gray-900/60 border-2 border-gray-700/50 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 transition-all duration-300 focus:outline-none focus:border-[#52ff33] focus:shadow-[0_0_15px_rgba(82,255,51,0.15)] focus:bg-gray-900/80 hover:border-gray-600"
                                placeholder="tu@correo.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                autoComplete="email"
                            />
                        </div>

                        {/* Password Input */}
                        <div className="mb-3">
                            <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Contraseña</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    className="w-full bg-gray-900/60 border-2 border-gray-700/50 rounded-xl px-4 py-3.5 pr-12 text-white placeholder-gray-600 transition-all duration-300 focus:outline-none focus:border-[#52ff33] focus:shadow-[0_0_15px_rgba(82,255,51,0.15)] focus:bg-gray-900/80 hover:border-gray-600"
                                    placeholder="Crea una contraseña segura"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    autoComplete="new-password"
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

                        {/* Password Strength Indicator */}
                        {formData.password && (
                            <div className="mb-7 animate-fade-in">
                                <div className="flex gap-1.5 mb-1.5">
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <div
                                            key={i}
                                            className="h-1.5 flex-1 rounded-full transition-all duration-500"
                                            style={{
                                                backgroundColor: i <= strength.level ? strength.color : 'rgba(255,255,255,0.1)'
                                            }}
                                        ></div>
                                    ))}
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs transition-colors" style={{ color: strength.color }}>
                                        {strength.label}
                                    </span>
                                    {strength.level >= 4 && (
                                        <CheckCircle size={14} className="text-[#52ff33]" />
                                    )}
                                </div>
                            </div>
                        )}

                        {!formData.password && <div className="mb-7"></div>}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-[#0a1f0a] border-2 border-[#52ff33] text-[#52ff33] font-bold py-4 rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(82,255,51,0.2)] hover:bg-[#52ff33] hover:text-black hover:shadow-[0_0_30px_rgba(82,255,51,0.5)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2 text-lg"
                        >
                            {isLoading ? (
                                <div className="w-6 h-6 border-3 border-[#52ff33]/30 border-t-[#52ff33] rounded-full animate-spin"></div>
                            ) : (
                                <>Registrarse</>
                            )}
                        </button>

                        {/* Link to Login */}
                        <p className="text-center text-gray-500 text-sm mt-6">
                            ¿Ya tienes cuenta?{' '}
                            <Link to="/login" className="text-[#52ff33] hover:text-[#3be020] font-semibold transition-colors hover:underline">
                                Inicia Sesión
                            </Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
