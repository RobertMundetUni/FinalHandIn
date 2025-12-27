import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Music, TreeDeciduous, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';

import heroImg from '../assets/images/cassa-de-la-selva.jpg';

const Home = () => {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    const features = [
        {
            icon: <TreeDeciduous className="h-8 w-8" />,
            title: "Nature & Cork",
            desc: "Discover the Gavarres massif and the cork industry."
        },
        {
            icon: <Music className="h-8 w-8" />,
            title: "Land of Musicians",
            desc: "Cradle of coblas and century-old musical tradition."
        },
        {
            icon: <Camera className="h-8 w-8" />,
            title: "Heritage",
            desc: "Modernist architecture and charming corners."
        }
    ];

    return (
        <div className="flex flex-col min-h-screen">
            
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <motion.div
                    style={{ y: y1 }}
                    className="absolute inset-0 z-0"
                >
                    <img
                        src={heroImg}
                        alt="Cassà de la Selva"
                        className="w-full h-full object-cover scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
                </motion.div>

                <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
                    <motion.div
                        style={{ opacity }}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <span className="block text-[#cca43b] text-lg md:text-xl font-medium tracking-[0.2em] mb-4 uppercase">
                            Welcome to
                        </span>
                        <h1 className="text-6xl md:text-8xl font-bold font-serif mb-8 leading-tight">
                            Cassà de la Selva
                        </h1>
                        <p className="text-xl md:text-2xl mb-10 font-light text-gray-200 max-w-2xl mx-auto leading-relaxed">
                            Where cork tradition meets nature's melody.
                        </p>

                        <Link
                            to="/activitats"
                            className="group inline-flex items-center px-8 py-4 bg-[#cca43b] text-[#1a4731] text-lg font-semibold rounded-none hover:bg-white transition-all duration-300"
                        >
                            Discover the Experience
                            <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </motion.div>
                </div>

                
                <motion.div
                    style={{ opacity }}
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/70"
                >
                    <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white to-transparent mx-auto"></div>
                </motion.div>
            </section>

            
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-64 h-64 bg-[#1a4731]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-[#cca43b] font-medium tracking-widest uppercase mb-4">Our Town</h2>
                            <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#1a4731] mb-8 leading-tight">
                                A legacy between<br />cork and mountains
                            </h3>
                            <p className="text-lg text-gray-600 leading-relaxed mb-6">
                                Located in a privileged setting between the Gavarres massif and the Selva plain,
                                Cassà de la Selva is a town with a rich history linked to the cork industry.
                            </p>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                Come and discover our architectural heritage, our musical culture, and
                                the natural environment that surrounds us.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-gray-100 pt-8">
                                <div>
                                    <span className="block text-3xl font-bold text-[#1a4731]">10k+</span>
                                    <span className="text-sm text-gray-500">Inhabitants</span>
                                </div>
                                <div>
                                    <span className="block text-3xl font-bold text-[#1a4731]">12</span>
                                    <span className="text-sm text-gray-500">Routes</span>
                                </div>
                                <div>
                                    <span className="block text-3xl font-bold text-[#1a4731]">100%</span>
                                    <span className="text-sm text-gray-500">Nature</span>
                                </div>
                            </div>
                        </motion.div>

                        <div className="grid grid-cols-1 gap-8">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.2 }}
                                    className="flex items-start space-x-4 p-6 bg-[#fcfbf9] rounded-xl hover:shadow-lg transition-shadow duration-300 border border-[#d4c5a9]/20"
                                >
                                    <div className="text-[#1a4731] bg-[#1a4731]/10 p-3 rounded-lg">
                                        {feature.icon}
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-serif font-bold text-[#1a4731] mb-2">{feature.title}</h4>
                                        <p className="text-gray-600">{feature.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            
            <section className="py-24 bg-[#1a4731] text-white relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text--[#cca43b] font-medium tracking-widest uppercase mb-4">Calendar</h2>
                        <h3 className="text-4xl md:text-5xl font-serif font-bold mb-4">Upcoming Events</h3>
                        <p className="text-gray-300 max-w-2xl mx-auto">Don't miss anything happening in Cassà.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { day: "30-01", month: "MAY/JUN", title: "Cork Fair", desc: "Crafts and cork industry exhibition. May 30, 31 & June 1." },
                            { day: "23", month: "JUN", title: "St. John's Eve", desc: "Bonfires and music in the square." },
                            { day: "13", month: "JUN", title: "Musicians' Night", desc: "Traditional cobla concert." }
                        ].map((event, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-lg hover:bg-white/10 transition-colors"
                            >
                                <div className="flex items-start justify-between mb-6">
                                    <div className="text-center bg-white text-[#1a4731] p-3 rounded-lg min-w-[80px]">
                                        <span className="block text-2xl font-bold">{event.day}</span>
                                        <span className="block text-xs font-bold tracking-wider">{event.month}</span>
                                    </div>
                                    <div className="bg-[#cca43b] h-2 w-2 rounded-full"></div>
                                </div>
                                <h4 className="text-xl font-bold mb-2">{event.title}</h4>
                                <p className="text-gray-400 text-sm">{event.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link to="/cultura" className="inline-flex items-center text-[#cca43b] hover:text-white transition-colors font-medium">
                            View full calendar <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
