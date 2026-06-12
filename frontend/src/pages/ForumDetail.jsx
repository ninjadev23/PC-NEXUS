import React, { useState, useEffect, useContext, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Trash2, Send, ArrowLeft } from 'lucide-react';

const ForumDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, token } = useContext(AuthContext);
    const [forum, setForum] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const ws = useRef(null);
    const chatEndRef = useRef(null);

    useEffect(() => {
        fetchForum();
        
        ws.current = new WebSocket(`ws://127.0.0.1:8000/ws/forums/${id}/`);
        ws.current.onmessage = (event) => {
            const data = JSON.parse(event.data);
            setMessages(prev => [...prev, data]);
        };

        return () => ws.current.close();
    }, [id]);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const fetchForum = async () => {
        try {
            const res = await axios.get(`http://127.0.0.1:8000/api/forums/forums/${id}/`);
            setForum(res.data);
            setMessages(res.data.comments.map(c => ({
                id: c.id,
                message: c.content,
                user: c.author.username,
                avatar: c.author.avatar ? `http://127.0.0.1:8000${c.author.avatar}` : null,
                created_at: c.created_at
            })));
        } catch (error) {
            console.error(error);
        }
    };

    const sendMessage = (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !user) return;
        
        ws.current.send(JSON.stringify({
            message: newMessage,
            user_id: user.id
        }));
        setNewMessage('');
    };

    const deleteForum = async () => {
        if (!window.confirm('¿Destruir esta dimensión?')) return;
        try {
            await axios.delete(`http://127.0.0.1:8000/api/forums/forums/${id}/`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            navigate('/');
        } catch (error) {
            console.error(error);
        }
    };

    if (!forum) return <div className="text-center portal-text mt-20 animate-pulse text-2xl">Abriendo portal...</div>;

    return (
        <div className="max-w-5xl mx-auto h-[85vh] flex flex-col glass-panel overflow-hidden shadow-[0_0_30px_rgba(82,255,51,0.2)] rounded-2xl relative animate-fade-in">
            {/* Back Button */}
            <button
                onClick={() => navigate(-1)}
                className="absolute top-4 left-4 z-20 flex items-center gap-1.5 text-gray-400 hover:text-[#52ff33] transition-all bg-black/40 hover:bg-black/60 backdrop-blur-sm px-3 py-2 rounded-full group"
            >
                <ArrowLeft size={18} className="group-hover:-translate-x-0.5 transition-transform" />
                <span className="text-sm font-medium hidden sm:inline">Volver</span>
            </button>

            {user && user.username === forum.author.username && (
                <button onClick={deleteForum} className="absolute top-4 right-4 z-20 text-red-500 hover:text-red-400 transition-colors bg-red-500/10 p-2 rounded-full hover:bg-red-500/20 backdrop-blur-sm">
                    <Trash2 size={20} />
                </button>
            )}
            
            {/* Unified Top Panel: Title and Description */}
            <div className="relative p-6 md:p-8 border-b border-[#52ff33]/30 bg-gradient-to-b from-[#0a1f0a] to-transparent shrink-0">
                {forum.image && (
                    <div className="absolute inset-0 z-0 opacity-10 bg-cover bg-center" style={{ backgroundImage: `url(${forum.image})` }}></div>
                )}
                <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/80 to-black/20"></div>
                
                <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start md:items-center pl-12 sm:pl-14">
                    <Link to={`/user/${forum.author.username}`} className="shrink-0 group">
                        {forum.author.avatar ? (
                            <img src={`http://127.0.0.1:8000${forum.author.avatar}`} alt="Avatar" className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#52ff33] shadow-[0_0_15px_rgba(82,255,51,0.4)] shrink-0 object-cover group-hover:shadow-[0_0_25px_rgba(82,255,51,0.6)] transition-shadow" />
                        ) : (
                            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gray-800 flex items-center justify-center border-2 border-[#52ff33] text-[#52ff33] font-bold text-3xl shadow-[0_0_15px_rgba(82,255,51,0.4)] shrink-0 group-hover:shadow-[0_0_25px_rgba(82,255,51,0.6)] transition-shadow">
                                {forum.author.username[0].toUpperCase()}
                            </div>
                        )}
                    </Link>
                    <div className="flex-1 w-full">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-white portal-text mb-2 drop-shadow-md break-words">{forum.title}</h1>
                        <p className="text-sm font-semibold text-[#52ff33] mb-4">
                            Foro creado por{' '}
                            <Link to={`/user/${forum.author.username}`} className="hover:underline hover:text-[#3be020] transition-colors">
                                {forum.author.username}
                            </Link>
                        </p>
                        <p className="text-gray-300 text-base md:text-lg whitespace-pre-wrap leading-relaxed bg-black/40 p-4 rounded-xl border border-[#52ff33]/20 shadow-inner backdrop-blur-sm">{forum.description}</p>
                    </div>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-black/40">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex gap-3 md:gap-4 ${msg.user === user?.username ? 'flex-row-reverse' : ''}`}>
                        <Link to={`/user/${msg.user}`} className="shrink-0 group">
                            {msg.avatar ? (
                                <img src={msg.avatar} alt="Avatar" className="w-10 h-10 rounded-full border border-gray-600 shadow-md flex-shrink-0 object-cover group-hover:border-[#52ff33] transition-colors" />
                            ) : (
                                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center border border-[#52ff33]/50 text-[#52ff33] text-sm font-bold shadow-md flex-shrink-0 group-hover:border-[#52ff33] group-hover:shadow-[0_0_10px_rgba(82,255,51,0.3)] transition-all">
                                    {msg.user[0].toUpperCase()}
                                </div>
                            )}
                        </Link>
                        <div className={`max-w-[85%] md:max-w-[75%] p-4 rounded-2xl shadow-sm ${msg.user === user?.username ? 'bg-[#52ff33]/10 border border-[#52ff33]/40 text-white rounded-tr-none' : 'bg-gray-800/60 border border-gray-700 text-gray-200 rounded-tl-none'}`}>
                            <Link to={`/user/${msg.user}`} className="text-sm font-bold text-[#52ff33] mb-1 tracking-wide hover:underline hover:text-[#3be020] transition-colors block">
                                {msg.user}
                            </Link>
                            <p className="text-base whitespace-pre-wrap leading-relaxed break-words">{msg.message}</p>
                        </div>
                    </div>
                ))}
                <div ref={chatEndRef} />
            </div>

            {/* Input Area */}
            {user ? (
                <form onSubmit={sendMessage} className="p-4 md:p-5 bg-[#0a1f0a]/90 border-t border-[#52ff33]/40 flex gap-3 md:gap-4 items-center shrink-0 z-10 relative">
                    <input 
                        type="text" 
                        className="flex-1 bg-gray-900/80 border border-gray-700 rounded-full px-5 py-3 md:px-6 md:py-4 text-white focus:outline-none focus:border-[#52ff33] focus:ring-1 focus:ring-[#52ff33] transition-all text-sm md:text-base"
                        placeholder="Transmite tu conocimiento..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                    />
                    <button type="submit" className="bg-[#52ff33] text-black p-3 rounded-full hover:bg-[#3be020] transition-all shadow-[0_0_15px_rgba(82,255,51,0.5)] flex items-center justify-center w-12 h-12 md:w-14 md:h-14 hover:scale-105 active:scale-95 shrink-0">
                        <Send size={20} className="-ml-1" />
                    </button>
                </form>
            ) : (
                <div className="p-5 md:p-6 bg-[#0a1f0a]/90 border-t border-[#52ff33]/40 text-center shrink-0 z-10 relative">
                    <p className="text-gray-400 font-medium">Debes unirte al Consejo para transmitir mensajes y unirte al debate.</p>
                </div>
            )}
        </div>
    );
};

export default ForumDetail;
