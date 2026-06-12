import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Carousel from '../components/Carousel';
import { ArrowRight } from 'lucide-react';

const Home = () => {
    const [forums, setForums] = useState([]);

    useEffect(() => {
        fetchForums();
    }, []);

    const fetchForums = async () => {
        try {
            const res = await axios.get('http://127.0.0.1:8000/api/forums/forums/');
            const data = Array.isArray(res.data) ? res.data : res.data.results || [];
            setForums(data);
        } catch (error) {
            console.error(error);
        }
    };

    const latestForums = forums.slice(0, 5);

    return (
        <div className="animate-fade-in">
            <header className="text-center py-16 md:py-24">
                <h1 className="text-5xl md:text-7xl font-extrabold portal-text mb-6">El Consejo de Sabios</h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">Hardware, Software, Optimización. Conecta con entusiastas y resuelve los misterios del cosmos digital.</p>
                <Link to="/forums" className="inline-flex items-center gap-2 bg-[#52ff33] text-black font-bold text-lg px-8 py-4 rounded-full hover:bg-[#3be020] transition-all shadow-[0_0_20px_rgba(82,255,51,0.5)] hover:scale-105 active:scale-95">
                    Explorar Foros <ArrowRight size={24} />
                </Link>
            </header>

            <section className="mb-12">
                <h2 className="text-3xl font-bold mb-8 text-[#52ff33] flex items-center justify-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#52ff33] animate-ping"></div>
                    Foros Recientes
                </h2>
                <Carousel forums={latestForums} />
            </section>
        </div>
    );
};

export default Home;
