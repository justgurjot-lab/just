
import React, { useState } from 'react';
import { FoodEntry } from '../types';
import { estimateFoodCalories } from '../services/geminiService';

interface FoodInputProps {
  onAddLog: (entry: FoodEntry) => void;
}

const FoodInput: React.FC<FoodInputProps> = ({ onAddLog }) => {
  const [input, setInput] = useState('');
  const [isEstimating, setIsEstimating] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isEstimating) return;

    setIsEstimating(true);
    try {
      const estimation = await estimateFoodCalories(input);
      const newEntry: FoodEntry = {
        id: Math.random().toString(36).substr(2, 9),
        name: estimation.name || input,
        calories: estimation.calories || 0,
        protein: estimation.protein || 0,
        carbs: estimation.carbs || 0,
        fats: estimation.fats || 0,
        timestamp: Date.now(),
        quantityDescription: estimation.quantityDescription || 'Standard portion'
      };
      onAddLog(newEntry);
      setInput('');
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    } catch (error) {
      console.error("Error estimating calories:", error);
      alert("Oops! Gemini couldn't analyze that. Try '2 parathas with curd' instead.");
    } finally {
      setIsEstimating(false);
    }
  };

  return (
    <div className="bg-white rounded-[40px] p-6 shadow-xl shadow-green-500/5 border border-green-50">
      <h3 className="text-lg font-black text-gray-800 mb-4 flex items-center uppercase tracking-tight">
        <span className="bg-green-100 text-green-600 p-2 rounded-2xl mr-3 shadow-inner">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
          </svg>
        </span>
        Quick Log
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative group">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What did you eat today?"
            className="w-full pl-5 pr-14 py-4 bg-gray-50 border border-gray-100 rounded-3xl focus:ring-4 focus:ring-orange-100 focus:bg-white outline-none transition-all placeholder:text-gray-400 font-medium"
            disabled={isEstimating}
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center space-x-2">
            {isEstimating && (
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-orange-500 border-t-transparent"></div>
            )}
            {!isEstimating && input && (
               <button 
                 type="submit"
                 className="bg-orange-500 text-white p-2 rounded-2xl shadow-lg shadow-orange-500/30 hover:scale-110 active:scale-95 transition-all"
               >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                 </svg>
               </button>
            )}
          </div>
        </div>
        
        {showSuccess && (
          <div className="text-center animate-bounce">
            <span className="text-green-500 text-xs font-bold uppercase tracking-widest bg-green-50 px-3 py-1 rounded-full">✓ Added Successfully</span>
          </div>
        )}

        <div className="flex flex-wrap gap-2 pt-1">
          {['2 Rotis', 'Masala Dosa', 'Dal Tadka', '1 Cup Chai'].map(suggestion => (
            <button
              key={suggestion}
              type="button"
              onClick={() => setInput(suggestion)}
              className="text-[10px] font-bold text-gray-400 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-full hover:bg-orange-50 hover:text-orange-500 hover:border-orange-100 transition-all uppercase tracking-tighter"
            >
              + {suggestion}
            </button>
          ))}
        </div>
      </form>
    </div>
  );
};

export default FoodInput;
