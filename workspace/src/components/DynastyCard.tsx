import React, { useState } from 'react';
import { ChevronDown, Calendar, Info } from 'lucide-react';
import type { Dynasty } from '../types/history';

interface DynastyCardProps {
  dynasty: Dynasty;
}

export const DynastyCard: React.FC<DynastyCardProps> = ({ dynasty }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const formatYear = (year: number): string => {
    if (year < 0) {
      return `公元前${Math.abs(year)}年`;
    }
    return `公元${year}年`;
  };

  const duration = dynasty.endYear - dynasty.startYear;

  return (
    <div 
      className="relative rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-gold/10"
      style={{ 
        background: `linear-gradient(135deg, ${dynasty.color}20 0%, ${dynasty.color}10 100%)`,
        border: `1px solid ${dynasty.color}30`
      }}
    >
      <div 
        className="h-1"
        style={{ backgroundColor: dynasty.color }}
      />
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: dynasty.color + '30' }}
            >
              <span className="text-xl font-bold" style={{ color: dynasty.color }}>
                {dynasty.name.charAt(0)}
              </span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">{dynasty.name}</h3>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <Calendar className="w-3 h-3" />
                <span>{formatYear(dynasty.startYear)} - {formatYear(dynasty.endYear)}</span>
              </div>
            </div>
          </div>
          
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`p-2 rounded-full transition-all duration-300 ${
              isExpanded ? 'bg-gold/20 text-gold' : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
          </button>
        </div>

        <p className="text-sm text-gray-300 leading-relaxed mb-3">
          {dynasty.description}
        </p>

        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Info className="w-3 h-3" />
          <span>持续约 {duration} 年</span>
        </div>

        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-white/10 animate-fade-in">
            <h4 className="text-sm font-medium text-gold mb-2">重要事件</h4>
            <ul className="space-y-1">
              {dynasty.notableEvents.map((event, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-gray-400">
                  <span className="text-gold/70 mt-1">•</span>
                  <span>{event}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
