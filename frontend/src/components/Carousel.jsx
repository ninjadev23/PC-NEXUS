import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Carousel = ({ forums }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (!forums || forums.length === 0) return;
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % forums.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [forums]);

    if (!forums || forums.length === 0) return null;

    const currentForum = forums[currentIndex];

    return (
        <div className="relative w-full max-w-4xl mx-auto h-64 md:h-80 rounded-xl overflow-hidden glass-panel border border-[#52ff33]/50 shadow-[0_0_30px_rgba(82,255,51,0.2)] mb-16">
            {currentForum.image ? (
                <div className="absolute inset-0 bg-cover bg-center opacity-40 transition-opacity duration-1000" style={{ backgroundImage: `url(${currentForum.image})` }}></div>
            ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#0a1f0a] to-black opacity-80"></div>
            )}
            
            <div className="absolute inset-0 bg-black/40"></div>

            <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <Link to={`/forum/${currentForum.id}`} className="group block">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-2 group-hover:text-[#52ff33] transition-colors portal-text drop-shadow-lg truncate">
                        {currentForum.title}
                    </h2>
                    <p className="text-gray-300 text-lg md:text-xl line-clamp-2 max-w-2xl mb-4">
                        {currentForum.description}
                    </p>
                    <div className="flex gap-4 items-center">
                        <span className="text-[#52ff33] bg-[#0a1f0a] px-4 py-2 rounded-full font-bold border border-[#52ff33]/30 flex items-center gap-2 group-hover:bg-[#52ff33] group-hover:text-black transition-all">
                            Entrar al Portal
                        </span>
                        <span className="text-gray-400 text-sm">
                            {currentForum.comments?.length || 0} comentarios
                        </span>
                    </div>
                </Link>
            </div>

            <div className="absolute bottom-4 right-4 flex gap-2">
                {forums.map((_, idx) => (
                    <div key={idx} className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-[#52ff33] shadow-[0_0_10px_#52ff33]' : 'bg-gray-600'}`} />
                ))}
            </div>
        </div>
    );
};

export default Carousel;
