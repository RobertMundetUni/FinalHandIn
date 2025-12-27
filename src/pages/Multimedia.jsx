import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Music, Image as ImageIcon, Film, AlertCircle } from 'lucide-react';
import originalImg from '../assets/images/original.jpg';
import cassavideo from '../assets/videos/cassa_de_la_selva.mp4';
import cassaAudio from '../assets/audio/cassa_de_la_selva.wav';

import colorImg from '../assets/images/original-color.jpg';
import contrastImg from '../assets/images/original-blackwhite.jpg';
import artisticImg from '../assets/images/original-lettering.jpg';
import sepiaImg from '../assets/images/original-sepia.jpg';

const Multimedia = () => {
    const [videoError, setVideoError] = useState(false);
    const [audioError, setAudioError] = useState(false);
    const [activeFilter, setActiveFilter] = useState('original');
    const videoRef = useRef(null);
    const [thumbnail, setThumbnail] = useState(null);
    const [videoErrorMsg, setVideoErrorMsg] = useState('');

    const handleVideoLoadedData = () => {
        try {
            const vid = videoRef.current;
            if (!vid || thumbnail) return;
            const canvas = document.createElement('canvas');
            const width = vid.videoWidth || vid.clientWidth || 640;
            const height = vid.videoHeight || vid.clientHeight || 360;
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(vid, 0, 0, width, height);
            const dataUrl = canvas.toDataURL('image/jpeg');
            setThumbnail(dataUrl);
        } catch (e) {
        }
    };

    useEffect(() => {
        const v = videoRef.current;
        if (v) {
            try { v.load(); } catch (e) { }
        }
    }, []);

    const filterImages = {
        original: originalImg,
        color: colorImg,
        contrast: contrastImg,
        artistic: artisticImg,
        sepia: sepiaImg
    };

    return (
        <div className="min-h-screen bg-[#111] text-white">
            <div className="relative py-24 px-4 overflow-hidden">
                <div className="absolute inset-0 bg-[#1a4731]/20 blur-3xl"></div>
                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        className="inline-block p-4 rounded-full bg-white/5 backdrop-blur-sm mb-6 border border-white/10"
                    >
                        <Film className="w-8 h-8 text-[#cca43b]" />
                    </motion.div>
                    <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 tracking-tight">
                        Multimedia <span className="text-[#cca43b]">Gallery</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
                        An immersive audiovisual experience to feel Cassà de la Selva.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 space-y-32">
                
                <motion.section
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    <div className="flex items-end justify-between mb-8 border-b border-white/10 pb-4">
                        <div>
                            <span className="text-[#cca43b] text-sm tracking-widest uppercase font-bold">Cinema</span>
                            <h2 className="text-3xl font-serif mt-2">Discover Cassà</h2>
                        </div>
                        <Play className="w-6 h-6 text-gray-500" />
                    </div>

                            <div className="aspect-video bg-black rounded-sm overflow-hidden shadow-2xl border border-white/10 relative group">
                        {!videoError ? (
                            <video
                                ref={videoRef}
                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                                controls
                                poster={thumbnail || "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"}
                                onError={() => {
                                    const err = videoRef.current && videoRef.current.error;
                                    const msg = err ? `MediaError code ${err.code}` : 'Video playback error';
                                    setVideoError(true);
                                    setVideoErrorMsg(msg);
                                }}
                                onLoadedData={handleVideoLoadedData}
                            >
                                <source src={cassavideo} type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                        ) : (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1a1a1a] text-gray-400">
                                <AlertCircle className="w-12 h-12 mb-4 text-[#cca43b]" />
                                <p className="text-lg font-medium">Video not available</p>
                                <p className="text-sm opacity-60">{videoErrorMsg || "File 'Cassà_de_la_Selva.mp4' not found"}</p>
                            </div>
                        )}
                    </div>
                    <p className="mt-6 text-gray-400 max-w-3xl text-lg font-light leading-relaxed">
                        A cinematic journey through cobblestone streets, cork industry, and the soul of our people.
                    </p>
                </motion.section>

                
                <motion.section
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="flex items-end justify-between mb-8 border-b border-white/10 pb-4">
                        <div>
                            <span className="text-[#cca43b] text-sm tracking-widest uppercase font-bold">Audio</span>
                            <h2 className="text-3xl font-serif mt-2">Narrated guide of Cassà de la Selva</h2>
                        </div>
                        <Music className="w-6 h-6 text-gray-500" />
                    </div>

                    <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors duration-300">
                        <div className="flex items-center space-x-6">
                            <div className="bg-[#cca43b] p-4 rounded-full text-[#111]">
                                <Music className="w-8 h-8" />
                            </div>
                            <div className="flex-grow">
                                {!audioError ? (
                                    <audio
                                        controls
                                        className="w-full opacity-80 hover:opacity-100 transition-opacity"
                                        onError={() => setAudioError(true)}
                                    >
                                        <source src={cassaAudio} type="audio/wav" />
                                        Your browser does not support the audio element.
                                    </audio>
                                ) : (
                                    <div className="bg-red-900/20 border border-red-900/50 rounded p-3 flex items-center text-red-200 text-sm">
                                        <AlertCircle className="w-4 h-4 mr-2" />
                                        Audio file not found (cassa_de_la_selva.wav)
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </motion.section>

                
                <motion.section
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="flex items-end justify-between mb-8 border-b border-white/10 pb-4">
                        <div>
                            <span className="text-[#cca43b] text-sm tracking-widest uppercase font-bold">Gallery</span>
                            <h2 className="text-3xl font-serif mt-2">Digital Art</h2>
                        </div>
                        <ImageIcon className="w-6 h-6 text-gray-500" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                        
                        <div className="relative group overflow-hidden rounded-lg bg-white/5 border border-white/10">
                            <div className="relative aspect-[4/3]">
                                <img
                                    key={activeFilter}
                                    src={filterImages[activeFilter]}
                                    alt={`Historical Archive - ${activeFilter}`}
                                    className="w-full h-full object-cover transition-opacity duration-500"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                />
                                <div className="absolute bottom-4 left-4 z-20 bg-black/70 backdrop-blur-md px-4 py-2 text-xs font-bold tracking-wider uppercase text-white">
                                    {activeFilter === 'original' ? 'Original Scan' :
                                        activeFilter === 'color' ? 'Color Enhanced' :
                                            activeFilter === 'contrast' ? 'Black & White' :
                                                activeFilter === 'artistic' ? 'Lettering Art' :
                                                    activeFilter === 'sepia' ? 'Sepia Style' : ''}
                                </div>
                            </div>
                        </div>

                        
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-4">Digital Art and Restoration</h3>
                            <p className="text-gray-400 mb-8 leading-relaxed">
                                Explore different artistic interpretations and digital enhancements of Cassà's imagery.
                                Interact with the controls below to switch between color grades, styles, and artistic overlays.
                            </p>

                            
                            <div className="space-y-4">
                                <p className="text-sm text-gray-500 uppercase tracking-wider font-bold mb-3">Filter Options</p>
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        { id: 'color', label: 'Color Enhanced' },
                                        { id: 'contrast', label: 'Black & White' },
                                        { id: 'artistic', label: 'Lettering Art' },
                                        { id: 'sepia', label: 'Sepia Style' }
                                    ].map((filter) => (
                                        <button
                                            key={filter.id}
                                            onClick={() => setActiveFilter(filter.id)}
                                            className={`p-3 rounded text-sm transition-all ${activeFilter === filter.id
                                                ? 'bg-[#cca43b] text-[#111] font-bold border-2 border-[#cca43b]'
                                                : 'bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/20'
                                                }`}
                                        >
                                            {filter.label}
                                        </button>
                                    ))}
                                </div>

                                
                                <button
                                    onClick={() => setActiveFilter('original')}
                                    className="w-full mt-4 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 font-medium py-2 px-4 rounded text-sm transition-all"
                                >
                                    Reset to Original
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.section>
            </div>
        </div>
    );
};

export default Multimedia;
