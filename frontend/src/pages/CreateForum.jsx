import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Camera, Send, AlertTriangle, ArrowLeft, Image as ImageIcon } from 'lucide-react';

const CreateForum = () => {
    const { user, token } = useContext(AuthContext);
    const navigate = useNavigate();

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [availableTags, setAvailableTags] = useState([]);
    const [selectedTags, setSelectedTags] = useState([]);
    const [imageFile, setImageFile] = useState(null);
    const [preview, setPreview] = useState(null);
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        // Redirigir si no está logueado
        if (user === null && !localStorage.getItem('token')) {
            navigate('/login');
        } else {
            fetchTags();
        }
    }, [user, navigate]);

    const fetchTags = async () => {
        try {
            const res = await axios.get('http://127.0.0.1:8000/api/forums/tags/');
            setAvailableTags(res.data);
        } catch (error) {
            console.error('Error fetching tags:', error);
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const removeImage = () => {
        setImageFile(null);
        setPreview(null);
    };

    const toggleTag = (tagId) => {
        if (selectedTags.includes(tagId)) {
            setSelectedTags(selectedTags.filter(id => id !== tagId));
        } else {
            setSelectedTags([...selectedTags, tagId]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim() || !description.trim()) {
            setError('El título y la descripción son obligatorios.');
            return;
        }

        setLoading(true);
        setError('');

        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        
        // El backend espera 'tag_ids' como array de IDs. Dependiendo de cómo lo maneje DRF, 
        // a veces hay que añadir cada ID por separado en el FormData.
        selectedTags.forEach(tagId => {
            formData.append('tag_ids', tagId);
        });

        if (imageFile) {
            formData.append('image', imageFile);
        }

        try {
            const res = await axios.post('http://127.0.0.1:8000/api/forums/forums/', formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            // Redirigir al nuevo foro
            navigate(`/forum/${res.data.id}`);
        } catch (err) {
            setError(err.response?.data?.detail || 'Error al crear el foro. Verifica los datos.');
        } finally {
            setLoading(false);
        }
    };

    if (!user) return null; // Esperando redirección o carga

    return (
        <div className="max-w-4xl mx-auto animate-fade-in">
            {/* Back Button */}
            <button
                onClick={() => navigate('/forums')}
                className="mb-6 inline-flex items-center gap-2 text-gray-400 hover:text-[#52ff33] transition-colors group"
            >
                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                <span className="font-medium">Volver a los Foros</span>
            </button>

            <form onSubmit={handleSubmit} className="glass-panel overflow-hidden relative" style={{ padding: 0 }}>
                {/* Top accent */}
                <div className="h-1.5 w-full bg-gradient-to-r from-[#52ff33] via-[#33ffaa] to-[#52ff33]"></div>

                <div className="p-8 md:p-10 space-y-8">
                    {/* Header */}
                    <div className="text-center md:text-left border-b border-gray-800 pb-6">
                        <h1 className="text-3xl md:text-4xl font-extrabold portal-text mb-2 tracking-tight">Crear Nuevo Foro</h1>
                        <p className="text-gray-400 text-lg">Comparte tu conocimiento o haz una pregunta a la comunidad del Consejo.</p>
                    </div>

                    {/* Error Alert */}
                    {error && (
                        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 animate-fade-in">
                            <AlertTriangle className="text-red-400 shrink-0 mt-0.5" size={20} />
                            <p className="text-red-300 text-sm leading-relaxed">{error}</p>
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Left Column: Title, Desc, Tags */}
                        <div className="space-y-6">
                            {/* Title Input */}
                            <div>
                                <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Título del Foro</label>
                                <input
                                    type="text"
                                    className="w-full bg-gray-900/60 border-2 border-gray-700/50 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 transition-all duration-300 focus:outline-none focus:border-[#52ff33] focus:shadow-[0_0_15px_rgba(82,255,51,0.15)] focus:bg-gray-900/80 hover:border-gray-600"
                                    placeholder="Ej: ¿Cuál es la mejor distro para gaming en 2026?"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                    maxLength={255}
                                />
                            </div>

                            {/* Description Input */}
                            <div>
                                <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Descripción Detallada</label>
                                <textarea
                                    className="w-full bg-gray-900/60 border-2 border-gray-700/50 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 transition-all duration-300 focus:outline-none focus:border-[#52ff33] focus:shadow-[0_0_15px_rgba(82,255,51,0.15)] focus:bg-gray-900/80 hover:border-gray-600 resize-none h-48"
                                    placeholder="Explica tu problema o comparte tu tutorial detalladamente..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Tags Selection */}
                            {availableTags.length > 0 && (
                                <div>
                                    <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Etiquetas (Opcional)</label>
                                    <div className="flex flex-wrap gap-2">
                                        {availableTags.map(tag => (
                                            <button
                                                key={tag.id}
                                                type="button"
                                                onClick={() => toggleTag(tag.id)}
                                                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 border ${
                                                    selectedTags.includes(tag.id)
                                                    ? 'bg-[#52ff33] text-black border-[#52ff33] shadow-[0_0_10px_rgba(82,255,51,0.4)]'
                                                    : 'bg-gray-900/60 text-gray-400 border-gray-700 hover:border-[#52ff33]/60 hover:text-[#52ff33]'
                                                }`}
                                            >
                                                #{tag.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Right Column: Image Upload */}
                        <div>
                            <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Imagen Ilustrativa (Opcional)</label>
                            
                            {!preview ? (
                                <div className="border-2 border-dashed border-gray-700/60 rounded-2xl h-full min-h-[250px] bg-gray-900/30 flex flex-col items-center justify-center relative hover:bg-gray-900/50 hover:border-[#52ff33]/50 transition-all group">
                                    <input 
                                        type="file" 
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                    />
                                    <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:text-[#52ff33] transition-all duration-300">
                                        <ImageIcon size={32} className="text-gray-500 group-hover:text-[#52ff33]" />
                                    </div>
                                    <p className="text-gray-300 font-medium mb-1">Arrastra una imagen o haz clic</p>
                                    <p className="text-gray-500 text-sm">PNG, JPG o WEBP (Máx. 5MB)</p>
                                </div>
                            ) : (
                                <div className="relative rounded-2xl overflow-hidden border-2 border-[#52ff33]/50 h-full min-h-[250px] group shadow-[0_0_20px_rgba(82,255,51,0.15)] bg-black">
                                    <img src={preview} alt="Preview" className="w-full h-full object-cover opacity-90 group-hover:opacity-60 transition-opacity duration-300 absolute inset-0" />
                                    
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                                        <div className="flex gap-4">
                                            <label className="bg-[#0a1f0a] border border-[#52ff33] text-[#52ff33] px-4 py-2 rounded-lg hover:bg-[#52ff33] hover:text-black transition-all cursor-pointer shadow-lg flex items-center gap-2 font-medium">
                                                <Camera size={18} /> Cambiar
                                                <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                                            </label>
                                            <button 
                                                type="button" 
                                                onClick={removeImage}
                                                className="bg-red-500/20 border border-red-500/50 text-red-400 px-4 py-2 rounded-lg hover:bg-red-500 hover:text-white transition-all shadow-lg font-medium"
                                            >
                                                Eliminar
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-6 border-t border-gray-800">
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full md:w-auto md:ml-auto md:px-12 bg-[#52ff33] text-black font-bold py-4 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(82,255,51,0.4)] hover:bg-[#3be020] hover:shadow-[0_0_30px_rgba(82,255,51,0.6)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2 text-lg"
                        >
                            {loading ? (
                                <div className="w-6 h-6 border-3 border-black/30 border-t-black rounded-full animate-spin"></div>
                            ) : (
                                <>
                                    <Send size={20} className="-ml-1" />
                                    Publicar Foro
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default CreateForum;
