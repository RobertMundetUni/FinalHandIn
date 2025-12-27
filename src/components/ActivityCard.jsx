import React from 'react';
import { Plus, Check, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const ActivityCard = ({ activity, onAdd, isAdded }) => {
    return (
        <motion.div
            whileHover={{ y: -8 }}
            className="group bg-white rounded-none overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full border border-gray-100"
        >
            <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
                <img
                    src={activity.image}
                    alt={activity.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-bold tracking-wider uppercase text-[#1a4731]">
                    {activity.category || 'Activity'}
                </div>
            </div>

            <div className="p-6 flex-grow flex flex-col justify-between relative">
                <div>
                    <div className="flex items-center text-gray-500 text-xs mb-3 space-x-2">
                        <Clock className="w-3 h-3" />
                        <span>{activity.duration}</span>
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-[#1a4731] mb-3 leading-tight group-hover:text-[#cca43b] transition-colors">
                        {activity.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-6 font-light">
                        {activity.description}
                    </p>
                </div>

                <div className="flex justify-between items-end mt-auto pt-6 border-t border-gray-100">
                    <div className="flex flex-col">
                        <span className="text-xs text-gray-400 uppercase tracking-wider">Price per person</span>
                        <span className="text-xl font-serif font-bold text-[#1a4731]">
                            {activity.price === 0 ? 'Free' : `${activity.price}€`}
                        </span>
                    </div>

                    <button
                        onClick={() => onAdd(activity)}
                        disabled={isAdded}
                        className={`flex items-center px-6 py-3 text-sm font-medium transition-all duration-300 ${isAdded
                            ? 'bg-[#1a4731]/10 text-[#1a4731] cursor-default'
                            : 'bg-[#1a4731] text-white hover:bg-[#cca43b] hover:shadow-md'
                            }`}
                    >
                        {isAdded ? (
                            <>
                                <Check className="w-4 h-4 mr-2" /> Added
                            </>
                        ) : (
                            <>
                                <Plus className="w-4 h-4 mr-2" /> Book
                            </>
                        )}
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default ActivityCard;
