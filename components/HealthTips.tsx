
import React from 'react';
import { HealthTip } from '../types';

interface HealthTipsProps {
  tips: HealthTip[];
  isLoading: boolean;
}

const HealthTips: React.FC<HealthTipsProps> = ({ tips, isLoading }) => {
  if (isLoading) {
    return (
      <div className="flex space-x-4 overflow-x-auto pb-4 custom-scrollbar">
        {[1, 2].map(i => (
          <div key={i} className="min-w-[280px] bg-white h-32 rounded-[32px] border border-gray-100 animate-pulse"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex space-x-4 overflow-x-auto pb-4 custom-scrollbar snap-x">
      {tips.map((tip, idx) => (
        <div 
          key={idx} 
          className="min-w-[280px] bg-white p-5 rounded-[32px] border border-orange-100/50 shadow-sm flex flex-col justify-between snap-center animate-in fade-in slide-in-from-right-4 duration-500"
          style={{ animationDelay: `${idx * 200}ms` }}
        >
          <div>
            <div className="flex justify-between items-start mb-3">
              <span className="text-[9px] uppercase font-black text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full border border-orange-100 tracking-widest">
                {tip.category}
              </span>
              <div className="text-orange-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM5.884 6.923a1 1 0 10-1.414-1.414l-.707.707a1 1 0 101.414 1.414l.707-.707zM15.823 6.216a1 1 0 00-1.414-1.414l-.707.707a1 1 0 101.414 1.414l.707-.707zM15.657 12.05a1 1 0 00-1.414-1.414l-.707.707a1 1 0 101.414 1.414l.707-.707zM4.47 11.343a1 1 0 10-1.414-1.414l-.707.707a1 1 0 101.414 1.414l.707-.707zM8 11a3 3 0 116 0 3 3 0 01-6 0z" />
                </svg>
              </div>
            </div>
            <h4 className="font-extrabold text-gray-800 mb-1 leading-tight text-sm uppercase tracking-tight">{tip.title}</h4>
            <p className="text-[11px] text-gray-500 leading-relaxed font-medium">{tip.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HealthTips;
