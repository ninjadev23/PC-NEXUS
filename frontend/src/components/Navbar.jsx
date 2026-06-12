import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Terminal, User as UserIcon, LogOut, Menu, X } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        setIsMobileMenuOpen(false);
        navigate('/');
    };

    return (
        <nav className="glass-panel sticky top-4 z-50 mx-4 px-6 py-4 transition-all duration-300 hover:shadow-[0_0_15px_rgba(82,255,51,0.3)]">
            <div className="flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2 group">
                    <Terminal className="text-[#52ff33] group-hover:animate-pulse" size={28} />
                    <span className="text-2xl font-bold tracking-widest portal-text">PC NEXUS</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-6">
                    <Link to="/forums" className="text-gray-300 hover:text-[#52ff33] transition-colors font-medium">Foros</Link>
                    {user ? (
                        <div className="flex items-center gap-4">
                            <Link to="/profile" className="flex items-center gap-2 text-gray-300 hover:text-[#52ff33] transition-colors">
                                {user.avatar ? (
                                    <img src={`http://127.0.0.1:8000${user.avatar}`} alt="Avatar" className="w-8 h-8 rounded-full border border-[#52ff33]" />
                                ) : (
                                    <UserIcon size={20} />
                                )}
                                <span>{user.username}</span>
                            </Link>
                            <button onClick={handleLogout} className="text-red-400 hover:text-red-300 transition-colors">
                                <LogOut size={20} />
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link to="/login" className="text-gray-300 hover:text-[#52ff33] transition-colors">Entrar</Link>
                            <Link to="/register" className="bg-[#0a1f0a] border border-[#52ff33] text-[#52ff33] px-4 py-2 rounded-lg hover:bg-[#52ff33] hover:text-black transition-all shadow-[0_0_10px_rgba(82,255,51,0.2)]">Unirse al Consejo</Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button 
                    className="md:hidden text-[#52ff33] hover:text-white transition-colors"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden mt-4 flex flex-col gap-4 pt-4 border-t border-[#52ff33]/20 animate-fade-in">
                    <Link to="/forums" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-300 hover:text-[#52ff33] transition-colors font-medium block">Foros</Link>
                    {user ? (
                        <div className="flex flex-col gap-4">
                            <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-2 text-gray-300 hover:text-[#52ff33] transition-colors">
                                {user.avatar ? (
                                    <img src={`http://127.0.0.1:8000${user.avatar}`} alt="Avatar" className="w-8 h-8 rounded-full border border-[#52ff33]" />
                                ) : (
                                    <UserIcon size={20} />
                                )}
                                <span>{user.username}</span>
                            </Link>
                            <button onClick={handleLogout} className="text-red-400 hover:text-red-300 transition-colors flex items-center gap-2">
                                <LogOut size={20} /> Cerrar Sesión
                            </button>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-4">
                            <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-300 hover:text-[#52ff33] transition-colors block">Entrar</Link>
                            <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="bg-[#0a1f0a] border border-[#52ff33] text-[#52ff33] px-4 py-2 rounded-lg text-center hover:bg-[#52ff33] hover:text-black transition-all">Unirse al Consejo</Link>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
