
import React from 'react';
import { MealSuggestion } from '../types';

interface MealSuggestionsProps {
  suggestions: MealSuggestion[];
  isLoading: boolean;
}

const MealSuggestions: React.FC<MealSuggestionsProps> = ({ suggestions, isLoading }) => {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex space-x-4 animate-pulse">
            <div className="w-20 h-20 bg-gray-100 rounded-2xl flex-shrink-0"></div>
            <div className="flex-1 space-y-2 py-1">
              <div className="h-4 bg-gray-100 rounded w-3/4"></div>
              <div className="h-3 bg-gray-100 rounded w-1/2"></div>
              <div className="h-2 bg-gray-100 rounded w-full mt-4"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {suggestions.map((s, idx) => (
        <div 
          key={idx} 
          className="bg-white p-3 rounded-3xl border border-gray-100 shadow-sm flex space-x-4 transform transition-all duration-500 hover:scale-[1.02] hover:shadow-md animate-in fade-in slide-in-from-bottom-4 fill-mode-both"
          style={{ animationDelay: `${idx * 150}ms` }}
        >
          <div className="flex-shrink-0 w-24 h-24 bg-orange-50 rounded-2xl overflow-hidden relative border border-orange-100">
            {s.imageUrl ? (
              <img 
                src={s.imageUrl} 
                alt={s.dish} 
                className="w-full h-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-orange-500 font-black text-2xl">
                {s.time.charAt(0)}
              </div>
            )}
            <div className="absolute top-1 left-1 bg-white/90 backdrop-blur-sm px-1.5 py-0.5 rounded-lg shadow-sm">
              <span className="text-[9px] font-bold text-gray-600 uppercase tracking-tighter">{s.time}</span>
            </div>
          </div>
          <div className="flex-1 min-w-0 pr-1">
            <div className="flex justify-between items-start gap-2">
              <h4 className="font-bold text-gray-800 text-sm leading-tight truncate">{s.dish}</h4>
              <span className="text-[10px] font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded-full flex-shrink-0 border border-green-100">
                {s.calories} kcal
              </span>
            </div>
            <p className="text-[11px] text-gray-500 mt-0.5">{s.portion}</p>
            <div className="mt-2 bg-gray-50 rounded-xl p-2">
              <p className="text-[10px] text-gray-600 leading-relaxed italic">
                <span className="font-bold text-orange-500 not-italic mr-1">★</span> {s.benefits}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MealSuggestions;
