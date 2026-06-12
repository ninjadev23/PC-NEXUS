import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { MessageSquare, Star, Search, Tag as TagIcon, PlusCircle } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const ForumsList = () => {
    const { user } = useContext(AuthContext);
    const [forums, setForums] = useState([]);
    const [search, setSearch] = useState('');
    const [tags, setTags] = useState([]);
    const [selectedTag, setSelectedTag] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTags();
    }, []);

    useEffect(() => {
        fetchForums();
    }, [search, selectedTag]);

    const fetchTags = async () => {
        try {
            const res = await axios.get('http://127.0.0.1:8000/api/forums/tags/');
            setTags(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    const fetchForums = async () => {
        setLoading(true);
        try {
            let url = 'http://127.0.0.1:8000/api/forums/forums/';
            const params = [];
            if (search) params.push(`search=${search}`);
            if (selectedTag) params.push(`tags__name=${selectedTag}`);
            
            if (params.length > 0) {
                url += `?${params.join('&')}`;
            }

            const res = await axios.get(url);
            // Handle if pagination is added in the future
            const data = Array.isArray(res.data) ? res.data : res.data.results || [];
            setForums(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleTagClick = (tagName) => {
        if (selectedTag === tagName) {
            setSelectedTag(''); // toggle off
        } else {
            setSelectedTag(tagName);
        }
    };

    return (
        <div className="animate-fade-in max-w-7xl mx-auto">
            <header className="mb-10 text-center relative">
                <h1 className="text-4xl md:text-5xl font-extrabold portal-text mb-4">Directorio de Foros</h1>
                <p className="text-gray-400 text-lg mb-6">Encuentra discusiones, tutoriales y resuelve tus dudas.</p>
                
                {user ? (
                    <Link to="/forums/create" className="inline-flex items-center gap-2 bg-[#52ff33] text-black font-bold px-6 py-3 rounded-full transition-all shadow-[0_0_15px_rgba(82,255,51,0.4)] hover:bg-[#3be020] hover:scale-105 active:scale-95">
                        <PlusCircle size={20} /> Crear Nuevo Foro
                    </Link>
                ) : (
                    <Link to="/login" className="inline-flex items-center gap-2 bg-gray-800 text-[#52ff33] border border-[#52ff33] font-bold px-6 py-3 rounded-full transition-all hover:bg-[#52ff33] hover:text-black hover:shadow-[0_0_15px_rgba(82,255,51,0.4)]">
                        <PlusCircle size={20} /> Inicia sesión para crear foros
                    </Link>
                )}
            </header>

            <div className="mb-8 flex flex-col items-center gap-6">
                <div className="relative w-full max-w-2xl">
                    <input 
                        type="text" 
                        placeholder="Buscar por título o contenido..." 
                        className="w-full glass-panel py-4 px-6 pl-12 text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#52ff33] transition-all text-lg"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <Search className="absolute left-4 top-4 text-gray-400" size={24} />
                </div>

                {tags.length > 0 && (
                    <div className="flex flex-wrap justify-center gap-3 max-w-4xl">
                        <span className="flex items-center gap-2 text-gray-400 mr-2">
                            <TagIcon size={18} /> Etiquetas:
                        </span>
                        {tags.map(tag => (
                            <button
                                key={tag.id}
                                onClick={() => handleTagClick(tag.name)}
                                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 border ${
                                    selectedTag === tag.name 
                                    ? 'bg-[#52ff33] text-black border-[#52ff33] shadow-[0_0_15px_rgba(82,255,51,0.5)] scale-105' 
                                    : 'bg-gray-800/50 text-gray-300 border-gray-600 hover:border-[#52ff33] hover:text-[#52ff33]'
                                }`}
                            >
                                #{tag.name}
                            </button>
                        ))}
                        {selectedTag && (
                            <button 
                                onClick={() => setSelectedTag('')}
                                className="text-xs text-red-400 hover:text-red-300 ml-2 underline"
                            >
                                Limpiar filtro
                            </button>
                        )}
                    </div>
                )}
            </div>

            {loading ? (
                <div className="flex justify-center items-center py-20">
                    <div className="w-12 h-12 border-4 border-[#52ff33] border-t-transparent rounded-full animate-spin shadow-[0_0_15px_rgba(82,255,51,0.5)]"></div>
                </div>
            ) : forums.length === 0 ? (
                <div className="text-center py-20 glass-panel rounded-xl">
                    <p className="text-2xl text-gray-400 mb-2">No se encontraron dimensiones que coincidan con tu búsqueda.</p>
                    <p className="text-[#52ff33]">Prueba con otros términos o elimina el filtro de etiquetas.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {forums.map(forum => (
                        <Link to={`/forum/${forum.id}`} key={forum.id} className="glass-panel p-6 flex flex-col hover:-translate-y-2 transition-transform duration-300 hover:shadow-[0_0_20px_rgba(82,255,51,0.4)] group">
                            <div className="flex items-center gap-3 mb-4">
                                {forum.author.avatar ? (
                                    <img src={`http://127.0.0.1:8000${forum.author.avatar}`} alt="Avatar" className="w-10 h-10 rounded-full border border-gray-600 group-hover:border-[#52ff33] transition-colors" />
                                ) : (
                                    <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center border border-gray-600 group-hover:border-[#52ff33] transition-colors">
                                        <span className="text-[#52ff33] font-bold">{forum.author.username[0].toUpperCase()}</span>
                                    </div>
                                )}
                                <div>
                                    <p className="text-sm text-gray-300 font-semibold">{forum.author.username}</p>
                                    <p className="text-xs text-gray-500">{new Date(forum.created_at).toLocaleDateString()}</p>
                                </div>
                            </div>
                            <h3 className="text-xl font-bold mb-3 group-hover:text-[#52ff33] transition-colors line-clamp-2">{forum.title}</h3>
                            <p className="text-gray-400 text-sm mb-4 line-clamp-3 flex-grow">{forum.description}</p>
                            
                            {forum.image && (
                                <div className="mb-4 h-40 rounded-lg overflow-hidden border border-gray-700">
                                    <img src={forum.image} alt="Preview" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity group-hover:scale-105 duration-500" />
                                </div>
                            )}

                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-700/50">
                                <div className="flex gap-2 flex-wrap max-w-[60%]">
                                    {forum.tags.map(tag => (
                                        <span key={tag.id} className="text-xs px-2 py-1 bg-[#0a1f0a] rounded-md text-[#52ff33] border border-[#52ff33]/30">#{tag.name}</span>
                                    ))}
                                </div>
                                <div className="flex items-center gap-4 text-gray-400">
                                    <div className="flex items-center gap-1 hover:text-yellow-400 transition-colors">
                                        <Star size={18} className={forum.rating > 0 ? "text-yellow-400" : ""} />
                                        <span className="text-sm font-medium">{forum.rating}</span>
                                    </div>
                                    <div className="flex items-center gap-1 hover:text-[#52ff33] transition-colors">
                                        <MessageSquare size={18} />
                                        <span className="text-sm font-medium">{forum.comments?.length || 0}</span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ForumsList;
