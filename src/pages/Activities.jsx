import React from 'react';
import { activities } from '../data/activities';
import ActivityCard from '../components/ActivityCard';
import Cart from '../components/Cart';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

const Activities = () => {
    const { addToCart, cart } = useCart();

    return (
        <div className="min-h-screen bg-[#fcfbf9]">
            
            <div className="bg-[#1a4731] text-white py-24 px-4 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-6xl font-serif font-bold mb-6"
                    >
                        Unique Experiences
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-300 max-w-2xl mx-auto font-light"
                    >
                        Immerse yourself in the culture, nature, and gastronomy of Cassà.
                        Create your custom itinerary.
                    </motion.p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="flex flex-col lg:flex-row gap-12">
                    
                    <div className="lg:w-3/4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {activities.map((activity, index) => (
                                <motion.div
                                    key={activity.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <ActivityCard
                                        activity={activity}
                                        onAdd={addToCart}
                                        isAdded={cart.some(item => item.id === activity.id)}
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    
                    <div className="lg:w-1/4">
                        <div className="sticky top-24">
                            <Cart />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Activities;
