import React from 'react';
import { motion } from 'framer-motion';
import { Plane, Utensils, ShoppingBag, Shield, Star, CheckCircle2 } from 'lucide-react';

const PerkCard = ({ perk, index }) => {
    const getIcon = (category) => {
        const cat = category.toLowerCase();
        if (cat.includes('travel')) return <Plane className="w-5 h-5 text-blue-400" />;
        if (cat.includes('dining') || cat.includes('food')) return <Utensils className="w-5 h-5 text-orange-400" />;
        if (cat.includes('shopping')) return <ShoppingBag className="w-5 h-5 text-pink-400" />;
        if (cat.includes('insurance')) return <Shield className="w-5 h-5 text-green-400" />;
        return <Star className="w-5 h-5 text-yellow-400" />;
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass p-6 rounded-xl hover:bg-white/10 transition-colors border-l-4 border-l-blue-500/50"
        >
            <div className="flex items-start gap-4">
                <div className="p-2 bg-white/5 rounded-lg shrink-0">
                    {getIcon(perk.category)}
                </div>
                <div>
                    <h4 className="text-lg font-medium text-white mb-1">{perk.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">{perk.description}</p>
                    <span className="inline-block mt-3 text-xs font-medium px-2 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10">
                        {perk.category}
                    </span>
                </div>
            </div>
        </motion.div>
    );
};

const PerksDisplay = ({ data }) => {
    if (!data) return null;

    return (
        <div className="w-full max-w-4xl mx-auto space-y-8 pb-20">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-2"
            >
                <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                    {data.cardName}
                </h2>
                <p className="text-xl text-gray-400">{data.issuer}</p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-6 rounded-xl"
            >
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-400" /> Summary
                </h3>
                <p className="text-gray-300 leading-relaxed">{data.summary}</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.perks.map((perk, index) => (
                    <PerkCard key={index} perk={perk} index={index} />
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="glass-card p-6 rounded-xl border-t-4 border-t-red-500/50"
                >
                    <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-2">Annual Fee</h3>
                    <p className="text-2xl font-bold text-white">{data.annualFee}</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    className="glass-card p-6 rounded-xl border-t-4 border-t-purple-500/50"
                >
                    <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-2">Verdict</h3>
                    <p className="text-gray-300">{data.verdict}</p>
                </motion.div>
            </div>
        </div>
    );
};

export default PerksDisplay;
