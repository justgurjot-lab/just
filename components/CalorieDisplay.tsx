
import React from 'react';
import { FoodEntry } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface CalorieDisplayProps {
  consumed: number;
  target: number;
  logs: FoodEntry[];
  onRemove: (id: string) => void;
}

const CalorieDisplay: React.FC<CalorieDisplayProps> = ({ consumed, target, logs, onRemove }) => {
  const remaining = Math.max(0, target - consumed);
  const percentage = Math.min(100, (consumed / target) * 100);

  const data = [
    { name: 'Consumed', value: consumed },
    { name: 'Remaining', value: remaining }
  ];

  const COLORS = ['#f97316', '#f1f5f9'];

  return (
    <div className="bg-white rounded-[40px] p-6 shadow-xl shadow-orange-500/5 border border-white transform transition-all duration-300">
      <div className="flex items-center justify-between mb-2">
        <div className="flex-1 text-center">
          <p className="text-gray-400 text-[10px] font-bold mb-1 uppercase tracking-widest">Consumed</p>
          <p className="text-4xl font-black text-gray-900 tracking-tight transition-all duration-500">{consumed}</p>
          <p className="text-[10px] text-gray-400 font-medium">calories</p>
        </div>
        
        <div className="w-36 h-36 relative group">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={55}
                paddingAngle={4}
                dataKey="value"
                startAngle={90}
                endAngle={450}
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={COLORS[index % COLORS.length]} 
                    cornerRadius={10}
                    className="transition-all duration-700 ease-out"
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none transition-transform duration-300 group-hover:scale-110">
             <span className="text-2xl font-black text-orange-600">{Math.round(percentage)}%</span>
             <span className="text-[8px] text-gray-400 uppercase font-bold">Today</span>
          </div>
        </div>

        <div className="flex-1 text-center">
          <p className="text-gray-400 text-[10px] font-bold mb-1 uppercase tracking-widest">Target</p>
          <p className="text-4xl font-black text-gray-900 tracking-tight">{target}</p>
          <p className="text-[10px] text-gray-400 font-medium">calories</p>
        </div>
      </div>

      <div className="mt-4 bg-orange-50/50 rounded-3xl p-4 border border-orange-100/50">
        <h3 className="text-[11px] font-black text-orange-600 mb-3 flex items-center uppercase tracking-widest">
          <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2 animate-pulse"></div>
          Journal Entry
        </h3>
        <div className="max-h-40 overflow-y-auto custom-scrollbar space-y-2 pr-1">
          {logs.length === 0 ? (
            <div className="py-4 text-center">
              <p className="text-gray-300 text-xs italic">Nothing logged for today yet.</p>
            </div>
          ) : (
            logs.map((log, i) => (
              <div 
                key={log.id} 
                className="flex justify-between items-center bg-white border border-orange-100 p-3 rounded-2xl hover:shadow-sm transition-all animate-in fade-in slide-in-from-right-4 duration-300 group"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-gray-800 truncate">{log.name}</p>
                  <p className="text-[10px] text-gray-400 font-medium">{log.quantityDescription}</p>
                </div>
                <div className="flex items-center space-x-3 ml-2">
                  <span className="text-xs font-black text-orange-600 whitespace-nowrap">+{log.calories}</span>
                  <button 
                    onClick={() => onRemove(log.id)}
                    className="text-gray-300 hover:text-red-500 transition-colors p-1"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CalorieDisplay;
