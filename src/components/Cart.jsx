import React from 'react';
import { X, Trash2, Calendar, Minus, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

const Cart = () => {
    const { cart, removeFromCart, clearCart, updateQuantity } = useCart();

    const total = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);

    if (cart.length === 0) {
        return (
            <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-gray-900">Your plan is empty</h3>
                <p className="text-gray-500 text-sm mt-1">Add activities to organize your visit.</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden sticky top-24">
            <div className="p-4 bg-emerald-600 text-white flex justify-between items-center">
                <h3 className="font-bold text-lg flex items-center">
                    <Calendar className="w-5 h-5 mr-2" /> Your Plan
                </h3>
                <span className="bg-emerald-700 px-2 py-0.5 rounded text-sm font-medium">
                    {cart.length} activities
                </span>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-4 space-y-3">
                <AnimatePresence>
                    {cart.map((item) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="flex items-start justify-between bg-gray-50 p-3 rounded-lg group"
                        >
                            <div className="flex-1 min-w-0 mr-2">
                                <h4 className="text-sm font-medium text-gray-900 truncate">{item.title}</h4>
                                <div className="flex justify-between items-center mt-2">
                                    <p className="text-xs text-gray-500">{item.duration} • {item.price === 0 ? 'Free' : `${item.price}€`}</p>

                                    <div className="flex items-center space-x-2 bg-white rounded-md border border-gray-200 p-0.5">
                                        <button
                                            onClick={() => updateQuantity(item.id, -1)}
                                            className="p-1 hover:bg-gray-100 rounded text-gray-600 transition-colors"
                                            disabled={item.quantity <= 1}
                                        >
                                            <Minus className="w-3 h-3" />
                                        </button>
                                        <span className="text-xs font-medium w-4 text-center">{item.quantity || 1}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, 1)}
                                            className="p-1 hover:bg-gray-100 rounded text-gray-600 transition-colors"
                                        >
                                            <Plus className="w-3 h-3" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => removeFromCart(item.id)}
                                className="text-gray-400 hover:text-red-500 transition-colors p-1 ml-2"
                                aria-label="Remove"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <div className="p-4 border-t border-gray-100 bg-gray-50 space-y-4">
                <div className="flex justify-between items-center">
                    <span className="text-gray-600">Estimated total</span>
                    <span className="text-xl font-bold text-[#1a4731]">{total}€</span>
                </div>

                <button
                    onClick={clearCart}
                    className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors"
                >
                    <Trash2 className="w-4 h-4 mr-2" /> Clear list
                </button>
            </div>
        </div>
    );
};

export default Cart;
