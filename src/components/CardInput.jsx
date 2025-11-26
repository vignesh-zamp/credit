import React, { useState } from 'react';
import { Search, CreditCard, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const CardInput = ({ onSearch, isLoading }) => {
    const [cardName, setCardName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (cardName.trim()) {
            onSearch(cardName);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto space-y-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-8 rounded-2xl"
            >
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-blue-500/10 rounded-xl">
                        <CreditCard className="w-6 h-6 text-blue-400" />
                    </div>
                    <h2 className="text-2xl font-semibold text-white">Find Card Perks</h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400 group-focus-within:text-blue-400 transition-colors" />
                        </div>
                        <input
                            type="text"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            placeholder="Enter credit card name (e.g. Amex Platinum)"
                            className="w-full pl-11 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all"
                            disabled={isLoading}
                        />
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={isLoading || !cardName}
                        className={`w-full py-4 rounded-xl font-medium text-white flex items-center justify-center gap-2 transition-all ${isLoading || !cardName
                            ? 'bg-gray-700 cursor-not-allowed'
                            : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-lg hover:shadow-blue-500/25'
                            }`}
                    >
                        {isLoading ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                Analyze Benefits <ArrowRight className="w-4 h-4" />
                            </>
                        )}
                    </motion.button>
                </form>
            </motion.div>
        </div>
    );
};

export default CardInput;
