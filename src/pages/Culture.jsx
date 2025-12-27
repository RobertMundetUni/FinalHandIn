import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Music, Hammer, Users, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import EventCalendar from '../components/EventCalendar';

import corkFairImg from '../assets/images/fira-tap.jpg';
import musiciansNightImg from '../assets/images/nit-musics.jpg';
import majorFestivalImg from '../assets/images/festa-major.jpg';

const Culture = () => {
    const [expandedSection, setExpandedSection] = useState(null);
    const [showCalendar, setShowCalendar] = useState(false);

    const sections = [
        {
            id: 0,
            title: "Cork and Tap Fair",
            content: "The Cork & Tap Fair is a thematic event celebrating the cork identity of Cassà de la Selva. Strategically located between the Gavarres and the plain, the municipality has been shaped by this industry which has left a strong architectural and cultural imprint.",
            extraContent: "During the fair, usually held in late May or early June, visitors can enjoy live cork peeling demonstrations, visits to factories like Juan Costa Quer or Parramon Exportap, and tastings of wines and cavas stoppered with Cassà cork. Family workshops, the peelers' popular dinner, and the Technical Talk are also organized. It is a unique opportunity to discover the journey of cork from the forest to the table.",
            image: corkFairImg,
            icon: <Hammer className="w-6 h-6" />,
            date: "May 30, 31 & June 1"
        },
        {
            id: 1,
            title: "Musicians' Night",
            content: "Since 1976, the Musicians' Night is Cassà's annual tribute to its performers. A tradition born from a café chat that has become a cultural benchmark, bringing together more than 50 local musicians in a monumental cobla.",
            extraContent: "The event takes place on the Friday starting the Main Festival, usually in Plaça de la Coma. Musicians from coblas like La Selvatana or La Principal de Cassà join to interpret sardanas by local composers. The most emotional moment is the joint performance of 'El Sereno' by Josep Coll i Ligora, a true anthem for the people of Cassà. In 2025, the 50th anniversary of the organizing entity, Amics de la Sardana, will be celebrated.",
            image: musiciansNightImg,
            icon: <Music className="w-6 h-6" />,
            date: "June 13"
        },
        {
            id: 2,
            title: "Major Festival",
            content: "The great festival of Cassà is celebrated 56 days after Easter. A week where the town transforms with decorated streets, popular culture, and activities for all ages, keeping the most rooted traditions alive.",
            extraContent: "The program includes the opening speech, parades with giants and big-heads, the correfoc, and the traditional 'Cassà dresses in music' with concerts throughout the town. Also notable are the 'Barraques', a nightly meeting point, and religious acts like the Mass of the Holy Thorn. The festival ends with a spectacular fireworks display, concluding days of overflowing joy and brotherhood.",
            image: majorFestivalImg,
            icon: <Users className="w-6 h-6" />,
            date: "June 13-17"
        }
    ];

    const toggleSection = (index) => {
        setExpandedSection(expandedSection === index ? null : index);
    };

    return (
        <div className="min-h-screen bg-[#fcfbf9]">
            <AnimatePresence>
                {showCalendar && <EventCalendar onClose={() => setShowCalendar(false)} />}
            </AnimatePresence>

            
            <div className="bg-[#1a4731] text-white py-16 md:py-24 px-4 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-6xl font-serif font-bold mb-6"
                    >
                        Culture & Traditions
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-300 max-w-2xl mx-auto font-light"
                    >
                        The soul of Cassà through its festivals, its people, and its legacy.
                    </motion.p>
                </div>
            </div>

            
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {sections.map((section, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                        className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-12 mb-16 md:mb-24 items-start`}
                    >
                        <div className="md:w-1/2 md:sticky md:top-24">
                            <div className="relative rounded-lg overflow-hidden shadow-xl group">
                                <div className="absolute inset-0 bg-[#1a4731]/20 group-hover:bg-transparent transition-colors duration-500"></div>
                                <img
                                    src={section.image}
                                    alt={section.title}
                                    className="w-full h-80 object-cover transform group-hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        </div>
                        <div className="md:w-1/2 space-y-6">
                            <div className="flex items-center space-x-3 text-[#cca43b]">
                                {section.icon}
                                <span className="font-bold tracking-wider uppercase text-sm">{section.date}</span>
                            </div>
                            <h2 className="text-4xl font-serif font-bold text-[#1a4731]">{section.title}</h2>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                {section.content}
                            </p>

                            <AnimatePresence>
                                {expandedSection === index && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <p className="text-gray-600 text-lg leading-relaxed mt-4 pb-2 border-t border-gray-100 pt-4">
                                            {section.extraContent}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <button
                                onClick={() => toggleSection(index)}
                                className="flex items-center text-[#1a4731] font-bold border-b-2 border-[#cca43b] pb-1 hover:text-[#cca43b] transition-colors focus:outline-none"
                            >
                                {expandedSection === index ? 'Read less' : 'Read more'}
                                {expandedSection === index ? <ChevronUp className="ml-2 w-4 h-4" /> : <ChevronDown className="ml-2 w-4 h-4" />}
                            </button>
                        </div>
                    </motion.div>
                ))}

                
                <div className="bg-white p-6 md:p-12 rounded-2xl shadow-lg border border-gray-100 text-center mt-12">
                    <Calendar className="w-12 h-12 text-[#1a4731] mx-auto mb-6" />
                    <h2 className="text-3xl font-serif font-bold text-[#1a4731] mb-4">Cultural Calendar</h2>
                    <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                        Check the complete schedule of activities, concerts, and exhibitions taking place in Cassà de la Selva throughout the year.
                    </p>
                    <button
                        onClick={() => setShowCalendar(true)}
                        className="inline-block bg-[#1a4731] text-white px-8 py-3 rounded-none hover:bg-[#cca43b] transition-colors duration-300 font-medium"
                    >
                        View Full Calendar
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Culture;
