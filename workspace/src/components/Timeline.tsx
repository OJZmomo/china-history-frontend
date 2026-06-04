import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { HistoricalEvent } from '../types/history';
import { historicalEvents, dynasties } from '../data/historyData';

interface TimelineProps {
  onEventSelect: (event: HistoricalEvent) => void;
  selectedEvent: HistoricalEvent | null;
}

export const Timeline: React.FC<TimelineProps> = ({ onEventSelect, selectedEvent }) => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    const container = containerRef.current;
    if (container) {
      const scrollAmount = 200;
      const maxScroll = container.scrollWidth - container.clientWidth;
      setScrollPosition(prev => {
        const newPosition = direction === 'left' ? prev - scrollAmount : prev + scrollAmount;
        return Math.max(0, Math.min(newPosition, maxScroll));
      });
    }
  };

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollLeft = scrollPosition;
    }
  }, [scrollPosition]);

  

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'political': return '⚖️';
      case 'cultural': return '📚';
      case 'scientific': return '🔬';
      case 'military': return '⚔️';
      default: return '📖';
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => scroll('left')}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-ink/80 hover:bg-ink text-gold p-2 rounded-full shadow-lg backdrop-blur-sm transition-all hover:scale-110"
        style={{ marginLeft: '-20px' }}
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      
      <button
        onClick={() => scroll('right')}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-ink/80 hover:bg-ink text-gold p-2 rounded-full shadow-lg backdrop-blur-sm transition-all hover:scale-110"
        style={{ marginRight: '-20px' }}
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <div 
        ref={containerRef}
        className="overflow-x-auto scrollbar-hide py-6"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div className="flex items-center gap-4 min-w-max px-8">
          <div className="flex flex-col items-center">
            <div className="w-3 h-3 rounded-full bg-gold animate-pulse" />
            <span className="mt-2 text-xs text-gray-400 whitespace-nowrap">约170万年前</span>
          </div>

          {historicalEvents.map((event, index) => {
            const isSelected = selectedEvent?.id === event.id;
            const dynasty = event.dynasty ? dynasties.find(d => d.id === event.dynasty) : null;
            
            return (
              <React.Fragment key={event.id}>
                <div 
                  className="w-1 h-32 bg-gradient-to-b from-gold/50 to-gold/20"
                />
                
                <div
                  onClick={() => onEventSelect(event)}
                  className={`relative cursor-pointer transition-all duration-300 hover:scale-105 ${
                    isSelected ? 'scale-110' : ''
                  }`}
                >
                  <div 
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                      isSelected 
                        ? 'border-gold bg-gold shadow-lg' 
                        : 'border-gold/50 bg-ink hover:border-gold'
                    }`}
                  >
                    {isSelected && <div className="w-2 h-2 rounded-full bg-ink" />}
                  </div>
                  
                  <div 
                    className={`absolute top-6 left-1/2 -translate-x-1/2 w-48 p-3 rounded-lg backdrop-blur-md transition-all duration-300 ${
                      isSelected 
                        ? 'bg-gradient-to-br from-gold/20 to-gold/5 border border-gold/50 shadow-lg shadow-gold/20' 
                        : 'bg-ink/80 border border-gray-700 hover:border-gold/30'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{getCategoryIcon(event.category)}</span>
                      <span className="text-xs text-gray-400 whitespace-nowrap">{event.year}</span>
                    </div>
                    <h3 className={`text-sm font-medium mb-1 truncate ${
                      isSelected ? 'text-gold' : 'text-white'
                    }`}>
                      {event.title}
                    </h3>
                    {dynasty && (
                      <div className="flex items-center gap-1">
                        <div 
                          className="w-2 h-2 rounded-full" 
                          style={{ backgroundColor: dynasty.color }}
                        />
                        <span className="text-xs text-gray-500">{dynasty.name}</span>
                      </div>
                    )}
                  </div>
                  
                  {index < historicalEvents.length - 1 && (
                    <div className={`absolute top-2 left-full w-full h-0.5 ${
                      dynasty 
                        ? 'bg-gradient-to-r' 
                        : 'bg-gold/30'
                    }`}
                    style={dynasty ? { background: `linear-gradient(to right, ${dynasty.color}40, ${dynasty.color}20)` } : {}}
                    />
                  )}
                </div>
              </React.Fragment>
            );
          })}

          <div className="w-3 h-3 rounded-full bg-red-Chinese animate-pulse" />
          <span className="mt-2 text-xs text-gray-400 whitespace-nowrap">1949年</span>
        </div>
      </div>
    </div>
  );
};
