import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, AlertCircle } from 'lucide-react';
import CardInput from './components/CardInput';
import PerksDisplay from './components/PerksDisplay';
import { fetchCardPerks } from './services/ai';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (cardName) => {
    setLoading(true);
    setError(null);
    setData(null);

    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

    try {
      const result = await fetchCardPerks(apiKey, cardName);
      setData(result);
    } catch (err) {
      setError(err.message || "Failed to fetch perks. Please check your API key and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#0f0f11] text-white selection:bg-blue-500/30">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-4">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-medium text-gray-300">AI-Powered Credit Card Analysis</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
            Discover Your Card's <br className="hidden md:block" />
            <span className="text-blue-400">Hidden Superpowers</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Enter any credit card name and let our AI instantly reveal every perk, benefit, and insurance detail you're entitled to.
          </p>
        </motion.div>

        <CardInput onSearch={handleSearch} isLoading={loading} />

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="max-w-2xl mx-auto mt-6"
            >
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-200">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p>{error}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-12">
          <PerksDisplay data={data} />
        </div>
      </div>
    </div>
  );
}

export default App;
