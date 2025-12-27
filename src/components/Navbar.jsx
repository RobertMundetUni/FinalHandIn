import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = [
        { name: 'Home', path: '/' },
        { name: 'Culture', path: '/cultura' },
        { name: 'Activities', path: '/activitats' },
        { name: 'Multimedia', path: '/multimedia' },
    ];

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${scrolled || location.pathname !== '/' ? 'bg-[#1a4731]/95 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <a
                        href="https://www.google.com/maps/place/Cass%C3%A0+de+la+Selva"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 group"
                    >
                        <div className="bg-[#1a4731] p-2 rounded-full text-white transition-transform duration-300 group-hover:scale-110 border border-white/20">
                            <MapPin className="h-5 w-5" />
                        </div>
                        <span className="text-xl font-bold font-serif tracking-wide transition-colors duration-300 text-white">
                            Cassà de la Selva
                        </span>
                    </a>

                    
                    <div className="hidden md:flex space-x-8">
                        {links.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className="relative group"
                            >
                                <span className={`text-sm font-medium transition-colors duration-300 ${location.pathname === link.path
                                    ? 'text-[#cca43b]'
                                    : 'text-white/90 hover:text-white'
                                    }`}>
                                    {link.name}
                                </span>
                                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${location.pathname === link.path ? 'w-full bg-[#cca43b]' : 'bg-white'
                                    }`} />
                            </Link>
                        ))}
                    </div>

                    
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="focus:outline-none transition-colors duration-300 text-white"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
                    >
                        <div className="px-4 pt-4 pb-6 space-y-2">
                            {links.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${location.pathname === link.path
                                        ? 'bg-[#1a4731] text-white'
                                        : 'text-gray-600 hover:bg-[#fcfbf9] hover:text-[#1a4731]'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
