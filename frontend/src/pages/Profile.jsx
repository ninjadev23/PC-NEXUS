import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { Camera, Shield, Save, CheckCircle, AlertTriangle, Eye } from 'lucide-react';

const Profile = () => {
    const { user, token, setUser } = useContext(AuthContext);
    const [description, setDescription] = useState(user?.description || '');
    const [avatarFile, setAvatarFile] = useState(null);
    const [preview, setPreview] = useState(user?.avatar ? `http://127.0.0.1:8000${user.avatar}` : null);
    const [saving, setSaving] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setAvatarFile(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSave = async () => {
        setSaving(true);
        setSuccess('');
        setError('');
        const formData = new FormData();
        formData.append('description', description);
        if (avatarFile) formData.append('avatar', avatarFile);

        try {
            const res = await axios.patch('http://127.0.0.1:8000/api/users/profile/', formData, {
                headers: { 
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            setUser(res.data);
            setSuccess('¡Perfil actualizado correctamente!');
            setAvatarFile(null);
        } catch (err) {
            setError(err.response?.data?.detail || 'Error al guardar. Intenta de nuevo.');
        } finally {
            setSaving(false);
        }
    };

    if (!user) return <div className="text-center text-gray-400 mt-20 text-xl">No tienes acceso a esta sección.</div>;

    return (
        <div className="max-w-3xl mx-auto animate-fade-in">
            {/* Profile Card */}
            <div className="glass-panel overflow-hidden relative">
                {/* Top accent */}
                <div className="h-1.5 w-full bg-gradient-to-r from-[#52ff33] via-[#33ffaa] to-[#52ff33]"></div>

                {/* Banner area */}
                <div className="h-36 md:h-44 bg-gradient-to-br from-[#0a1f0a] via-[#0d2d0d] to-[#052005] relative overflow-hidden">
                    <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-4 left-8 w-40 h-40 rounded-full bg-[#52ff33]/20 blur-3xl"></div>
                        <div className="absolute bottom-0 right-12 w-56 h-56 rounded-full bg-[#52ff33]/10 blur-3xl"></div>
                    </div>
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSg4MiwyNTUsNTEsMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-50"></div>
                    
                    {/* Header label */}
                    <div className="absolute top-6 left-6 md:left-10 flex items-center gap-3">
                        <Shield className="text-[#52ff33]" size={24} />
                        <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">Mi Perfil</h2>
                    </div>
                </div>

                {/* Avatar overlapping banner */}
                <div className="relative px-6 md:px-10">
                    <div className="-mt-16 md:-mt-20 mb-6 flex flex-col sm:flex-row items-center sm:items-end gap-5">
                        {/* Avatar with upload */}
                        <div className="relative group shrink-0">
                            <div className="w-28 h-28 md:w-36 md:h-36 rounded-2xl border-4 border-[#0b0c10] overflow-hidden shadow-[0_0_30px_rgba(82,255,51,0.3)] bg-gray-900">
                                {preview ? (
                                    <img src={preview} alt="Profile" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                                        <span className="text-5xl md:text-6xl font-bold text-[#52ff33]">
                                            {user.username[0].toUpperCase()}
                                        </span>
                                    </div>
                                )}
                                {/* Upload overlay */}
                                <label className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-all duration-300 rounded-2xl">
                                    <Camera className="text-[#52ff33] mb-1" size={28} />
                                    <span className="text-[#52ff33] text-xs font-medium">Cambiar</span>
                                    <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
                                </label>
                            </div>
                            {avatarFile && (
                                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-yellow-500 rounded-full border-3 border-[#0b0c10] flex items-center justify-center">
                                    <Eye size={12} className="text-black" />
                                </div>
                            )}
                        </div>

                        {/* Name and info */}
                        <div className="text-center sm:text-left pb-2 flex-1">
                            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">{user.username}</h1>
                            <p className="text-gray-500 text-sm mt-1">{user.email}</p>
                        </div>
                    </div>
                </div>

                {/* Form Section */}
                <div className="px-6 md:px-10 pb-8 space-y-6">
                    {/* Success message */}
                    {success && (
                        <div className="p-4 rounded-xl bg-[#52ff33]/10 border border-[#52ff33]/30 flex items-center gap-3 animate-fade-in">
                            <CheckCircle className="text-[#52ff33] shrink-0" size={20} />
                            <p className="text-[#52ff33] text-sm font-medium">{success}</p>
                        </div>
                    )}

                    {/* Error message */}
                    {error && (
                        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-3 animate-fade-in">
                            <AlertTriangle className="text-red-400 shrink-0" size={20} />
                            <p className="text-red-300 text-sm">{error}</p>
                        </div>
                    )}

                    {/* Description */}
                    <div>
                        <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Biografía</label>
                        <textarea 
                            className="w-full bg-gray-900/60 border-2 border-gray-700/50 rounded-xl p-4 text-white placeholder-gray-600 focus:outline-none focus:border-[#52ff33] focus:shadow-[0_0_15px_rgba(82,255,51,0.15)] transition-all duration-300 resize-none h-32 hover:border-gray-600"
                            value={description}
                            onChange={(e) => { setDescription(e.target.value); setSuccess(''); }}
                            placeholder="Habla de tus builds, distros favoritas, o filosofías de optimización..."
                            maxLength={500}
                        />
                        <p className="text-right text-xs text-gray-600 mt-1">{description.length}/500</p>
                    </div>
                    
                    {/* Badges */}
                    <div>
                        <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Insignias</label>
                        <div className="flex flex-wrap gap-2 min-h-[40px] bg-gray-900/30 rounded-xl p-4 border border-gray-800/50">
                            {user.badges && user.badges.length > 0 ? (
                                user.badges.map((badge, idx) => (
                                    <span key={idx} className="bg-[#52ff33]/10 text-[#52ff33] border border-[#52ff33]/30 px-4 py-1.5 rounded-full text-sm font-medium shadow-[0_0_8px_rgba(82,255,51,0.1)]">
                                        {badge}
                                    </span>
                                ))
                            ) : (
                                <span className="text-gray-600 text-sm italic">Aún no tienes insignias.</span>
                            )}
                        </div>
                    </div>

                    {/* Save Button */}
                    <button 
                        onClick={handleSave}
                        disabled={saving}
                        className="w-full bg-[#52ff33] text-black font-bold py-4 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(82,255,51,0.4)] hover:bg-[#3be020] hover:shadow-[0_0_30px_rgba(82,255,51,0.6)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2 text-lg"
                    >
                        {saving ? (
                            <div className="w-6 h-6 border-3 border-black/30 border-t-black rounded-full animate-spin"></div>
                        ) : (
                            <>
                                <Save size={20} />
                                Guardar Cambios
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Profile;
