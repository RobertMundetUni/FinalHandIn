import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-[#1a4731] text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    
                    <div>
                        <div className="flex items-center space-x-2 mb-6">
                            <MapPin className="h-6 w-6 text-[#cca43b]" />
                            <span className="text-2xl font-serif font-bold">Cassà de la Selva</span>
                        </div>
                        <p className="text-gray-300 leading-relaxed mb-6">
                            Discover the essence of a town where history, music, and nature merge to create an unforgettable experience.
                        </p>
                        <div className="flex space-x-4">
                            <a href="https://www.instagram.com/ajcassa/?hl=es" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#cca43b] transition-colors"><Instagram className="h-5 w-5" /></a>
                            <a href="https://www.facebook.com/ajcassa/?locale=ca_ES" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#cca43b] transition-colors"><Facebook className="h-5 w-5" /></a>
                            <a href="https://x.com/ajcassa?lang=es" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#cca43b] transition-colors"><Twitter className="h-5 w-5" /></a>
                        </div>
                    </div>

                    
                    <div>
                        <h4 className="text-lg font-serif font-bold mb-6 text-[#cca43b]">Explore</h4>
                        <ul className="space-y-4">
                            <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link></li>
                            <li><Link to="/activitats" className="text-gray-300 hover:text-white transition-colors">Activities & Routes</Link></li>
                            <li><Link to="/multimedia" className="text-gray-300 hover:text-white transition-colors">Multimedia Gallery</Link></li>
                        </ul>
                    </div>

                    
                    <div>
                        <h4 className="text-lg font-serif font-bold mb-6 text-[#cca43b]">Contact</h4>
                        <ul className="space-y-4">
                            <li className="flex items-center space-x-3 text-gray-300">
                                <MapPin className="h-5 w-5 text-[#cca43b]" />
                                <span>Plaça de la Coma, 1, 17244 Cassà de la Selva</span>
                            </li>
                            <li className="flex items-center space-x-3 text-gray-300">
                                <Phone className="h-5 w-5 text-[#cca43b]" />
                                <span>+34 972 46 00 05</span>
                            </li>
                            <li className="flex items-center space-x-3 text-gray-300">
                                <Mail className="h-5 w-5 text-[#cca43b]" />
                                <span>turisme@cassa.cat</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 text-center text-gray-400 text-sm">
                    <p>&copy; {new Date().getFullYear()} Cassà de la Selva City Council. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
