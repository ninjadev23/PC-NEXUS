import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, User as UserIcon, Calendar, Award, MessageSquare } from 'lucide-react';

const UserPublicProfile = () => {
    const { username } = useParams();
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchProfile();
    }, [username]);

    const fetchProfile = async () => {
        setLoading(true);
        setError('');
        try {
            const res = await axios.get(`http://127.0.0.1:8000/api/users/user/${username}/`);
            setProfile(res.data);
        } catch (err) {
            if (err.response?.status === 404) {
                setError('Este usuario no existe en el Consejo.');
            } else {
                setError('No se pudo cargar el perfil.');
            }
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <div className="w-12 h-12 border-4 border-[#52ff33] border-t-transparent rounded-full animate-spin shadow-[0_0_15px_rgba(82,255,51,0.5)]"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 animate-fade-in">
                <div className="glass-panel p-10 text-center max-w-md">
                    <UserIcon size={48} className="text-gray-600 mx-auto mb-4" />
                    <p className="text-xl text-gray-400 mb-6">{error}</p>
                    <button
                        onClick={() => navigate(-1)}
                        className="inline-flex items-center gap-2 text-[#52ff33] hover:text-[#3be020] font-semibold transition-colors"
                    >
                        <ArrowLeft size={18} /> Volver
                    </button>
                </div>
            </div>
        );
    }

    const joinDate = profile.date_joined ? new Date(profile.date_joined).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }) : null;

    return (
        <div className="max-w-3xl mx-auto animate-fade-in">
            {/* Back Button */}
            <button
                onClick={() => navigate(-1)}
                className="mb-6 inline-flex items-center gap-2 text-gray-400 hover:text-[#52ff33] transition-colors group"
            >
                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                <span className="font-medium">Volver</span>
            </button>

            {/* Profile Card */}
            <div className="glass-panel overflow-hidden relative">
                {/* Banner */}
                <div className="h-40 md:h-52 bg-gradient-to-br from-[#0a1f0a] via-[#0d2d0d] to-[#052005] relative overflow-hidden">
                    <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-6 left-10 w-32 h-32 rounded-full bg-[#52ff33]/20 blur-3xl"></div>
                        <div className="absolute bottom-4 right-16 w-48 h-48 rounded-full bg-[#52ff33]/10 blur-3xl"></div>
                    </div>
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSg4MiwyNTUsNTEsMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-50"></div>
                </div>

                {/* Avatar - overlapping banner */}
                <div className="relative px-6 md:px-10">
                    <div className="-mt-16 md:-mt-20 mb-6 flex flex-col md:flex-row items-center md:items-end gap-5">
                        <div className="relative">
                            {profile.avatar ? (
                                <img
                                    src={`http://127.0.0.1:8000${profile.avatar}`}
                                    alt={profile.username}
                                    className="w-28 h-28 md:w-36 md:h-36 rounded-2xl border-4 border-[#0b0c10] shadow-[0_0_30px_rgba(82,255,51,0.3)] object-cover bg-gray-900"
                                />
                            ) : (
                                <div className="w-28 h-28 md:w-36 md:h-36 rounded-2xl border-4 border-[#0b0c10] bg-gray-800 flex items-center justify-center shadow-[0_0_30px_rgba(82,255,51,0.3)]">
                                    <span className="text-5xl md:text-6xl font-bold text-[#52ff33]">
                                        {profile.username[0].toUpperCase()}
                                    </span>
                                </div>
                            )}
                            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#52ff33] rounded-full border-3 border-[#0b0c10] shadow-[0_0_8px_rgba(82,255,51,0.6)]"></div>
                        </div>

                        <div className="text-center md:text-left pb-2 flex-1">
                            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">{profile.username}</h1>
                            {joinDate && (
                                <p className="text-gray-500 text-sm mt-1 flex items-center gap-1.5 justify-center md:justify-start">
                                    <Calendar size={14} /> Miembro desde {joinDate}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Info Sections */}
                <div className="px-6 md:px-10 pb-8 space-y-6">
                    {/* Description */}
                    <div className="bg-gray-900/40 rounded-xl p-5 border border-gray-800/50">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">Sobre mí</h3>
                        {profile.description ? (
                            <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{profile.description}</p>
                        ) : (
                            <p className="text-gray-600 italic">Este usuario aún no ha escrito su biografía.</p>
                        )}
                    </div>

                    {/* Badges */}
                    {profile.badges && profile.badges.length > 0 && (
                        <div className="bg-gray-900/40 rounded-xl p-5 border border-gray-800/50">
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-2">
                                <Award size={14} /> Insignias
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {profile.badges.map((badge, idx) => (
                                    <span
                                        key={idx}
                                        className="bg-[#52ff33]/10 text-[#52ff33] border border-[#52ff33]/30 px-4 py-1.5 rounded-full text-sm font-medium shadow-[0_0_8px_rgba(82,255,51,0.1)]"
                                    >
                                        {badge}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UserPublicProfile;
