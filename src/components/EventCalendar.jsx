import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar as CalendarIcon, MapPin, Clock } from 'lucide-react';

const EventCalendar = ({ onClose }) => {
    const [selectedMonth, setSelectedMonth] = useState(5);

    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    const events = [
        {
            date: new Date(2025, 4, 30),
            title: "Cork and Tap Fair",
            type: "fair",
            color: "bg-amber-500"
        },
        {
            date: new Date(2025, 4, 31),
            title: "Cork and Tap Fair",
            type: "fair",
            color: "bg-amber-500"
        },
        {
            date: new Date(2025, 5, 1),
            title: "Cork and Tap Fair",
            type: "fair",
            color: "bg-amber-500"
        },
        {
            date: new Date(2025, 5, 13),
            title: "Musicians' Night",
            type: "music",
            color: "bg-purple-500"
        },
        {
            date: new Date(2025, 5, 13),
            title: "Major Festival",
            type: "party",
            color: "bg-red-500"
        },
        {
            date: new Date(2025, 5, 14),
            title: "Major Festival",
            type: "party",
            color: "bg-red-500"
        },
        {
            date: new Date(2025, 5, 15),
            title: "Major Festival",
            type: "party",
            color: "bg-red-500"
        },
        {
            date: new Date(2025, 5, 16),
            title: "Major Festival",
            type: "party",
            color: "bg-red-500"
        },
        {
            date: new Date(2025, 5, 17),
            title: "Major Festival",
            type: "party",
            color: "bg-red-500"
        },
        {
            date: new Date(2025, 5, 23),
            title: "St. John's Eve",
            type: "tradition",
            color: "bg-yellow-400"
        }
    ];

    const getDaysInMonth = (month, year) => {
        return new Date(year, month + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (month, year) => {
        return new Date(year, month, 1).getDay();
    };

    const renderCalendar = () => {
        const year = 2025;
        const daysInMonth = getDaysInMonth(selectedMonth, year);
        const firstDay = getFirstDayOfMonth(selectedMonth, year);
        const days = [];

        
        for (let i = 0; i < (firstDay === 0 ? 6 : firstDay - 1); i++) {
            days.push(<div key={`empty-${i}`} className="h-10 w-10"></div>);
        }

        
        for (let day = 1; day <= daysInMonth; day++) {
            const currentDate = new Date(year, selectedMonth, day);
            const dayEvents = events.filter(e =>
                e.date.getDate() === day &&
                e.date.getMonth() === selectedMonth
            );

            days.push(
                <div key={day} className="relative h-10 w-10 flex items-center justify-center text-sm">
                    <span className={`z-10 ${dayEvents.length > 0 ? 'text-white font-bold' : 'text-gray-700'}`}>
                        {day}
                    </span>
                    {(() => {
                        if (dayEvents.length === 2) {
                            const [e1, e2] = dayEvents;
                            return (
                                <div className="absolute inset-0 rounded-full overflow-hidden" title={`${e1.title} / ${e2.title}`}>
                                    <div className={`absolute inset-y-0 left-0 w-1/2 ${e1.color} opacity-90`}></div>
                                    <div className={`absolute inset-y-0 right-0 w-1/2 ${e2.color} opacity-90`}></div>
                                </div>
                            );
                        }

                        return dayEvents.map((event, idx) => (
                            <div
                                key={idx}
                                className={`absolute inset-0 rounded-full ${event.color} opacity-80`}
                                title={event.title}
                            ></div>
                        ));
                    })()}
                </div>
            );
        }

        return days;
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden max-h-[85vh] flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                <div className="bg-[#1a4731] p-4 text-white flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-serif font-bold">Calendar 2025</h2>
                        <p className="text-white/80 text-sm">Cassà de la Selva</p>
                    </div>
                    <button onClick={onClose} className="text-white/80 hover:text-white transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="p-4 overflow-y-auto">
                    <div className="flex justify-between items-center mb-6">
                        <button
                            onClick={() => setSelectedMonth(prev => Math.max(0, prev - 1))}
                            className="p-2 hover:bg-gray-100 rounded-full"
                            disabled={selectedMonth === 0}
                        >
                            ←
                        </button>
                        <span className="text-lg font-bold text-[#1a4731] uppercase tracking-wider">
                            {months[selectedMonth]}
                        </span>
                        <button
                            onClick={() => setSelectedMonth(prev => Math.min(11, prev + 1))}
                            className="p-2 hover:bg-gray-100 rounded-full"
                            disabled={selectedMonth === 11}
                        >
                            →
                        </button>
                    </div>

                    <div className="grid grid-cols-7 gap-1 mb-2 text-center text-xs font-bold text-gray-400 uppercase">
                        <div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div><div>Su</div>
                    </div>
                    <div className="grid grid-cols-7 gap-1 justify-items-center">
                        {renderCalendar()}
                    </div>

                    <div className="mt-8 space-y-3 border-t border-gray-100 pt-6">
                        <h3 className="text-sm font-bold text-gray-400 uppercase mb-3">Featured Events</h3>
                        {events.filter(e => e.date.getMonth() === selectedMonth).map((event, idx) => (
                            <div key={idx} className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                                <div className={`w-3 h-3 rounded-full ${event.color}`}></div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-[#1a4731] text-sm">{event.title}</h4>
                                    <p className="text-xs text-gray-500 flex items-center mt-1">
                                        <CalendarIcon className="w-3 h-3 mr-1" />
                                        {months[event.date.getMonth()]} {event.date.getDate()}
                                    </p>
                                </div>
                            </div>
                        ))}
                        {events.filter(e => e.date.getMonth() === selectedMonth).length === 0 && (
                            <p className="text-center text-gray-400 text-sm italic py-4">
                                No featured events this month.
                            </p>
                        )}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default EventCalendar;
