import React from 'react';
import { Crown, Users, Trophy, BookOpen, X } from 'lucide-react';
import type { HistoricalEvent } from '../types/history';
import { dynasties } from '../data/historyData';

interface EventCardProps {
  event: HistoricalEvent;
  onClose: () => void;
}

export const EventCard: React.FC<EventCardProps> = ({ event, onClose }) => {
  const dynasty = event.dynasty ? dynasties.find(d => d.id === event.dynasty) : null;

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'political': return '政治事件';
      case 'cultural': return '文化发展';
      case 'scientific': return '科技创新';
      case 'military': return '军事战争';
      default: return '历史事件';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'political': return 'from-blue-500/20 to-blue-600/10 border-blue-500/30';
      case 'cultural': return 'from-purple-500/20 to-purple-600/10 border-purple-500/30';
      case 'scientific': return 'from-green-500/20 to-green-600/10 border-green-500/30';
      case 'military': return 'from-red-500/20 to-red-600/10 border-red-500/30';
      default: return 'from-gray-500/20 to-gray-600/10 border-gray-500/30';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className={`relative max-w-lg w-full bg-gradient-to-br ${getCategoryColor(event.category)} border rounded-2xl shadow-2xl overflow-hidden animate-slide-up`}>
        <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
          <div className="w-full h-full bg-gold rounded-full blur-3xl" />
        </div>
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/20 hover:bg-black/40 transition-colors"
        >
          <X className="w-5 h-5 text-gray-300" />
        </button>

        <div className="relative p-6">
          <div className="flex items-center gap-3 mb-4">
            {dynasty && (
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: dynasty.color + '30' }}
              >
                <Crown className="w-6 h-6" style={{ color: dynasty.color }} />
              </div>
            )}
            <div>
              <span className="text-xs text-gold/80 uppercase tracking-wider">{getCategoryLabel(event.category)}</span>
              <h2 className="text-2xl font-bold text-white mt-1">{event.title}</h2>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-6 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>{event.year}</span>
            </div>
            {dynasty && (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: dynasty.color }} />
                <span>{dynasty.name}</span>
              </div>
            )}
          </div>

          <p className="text-gray-300 leading-relaxed mb-6">
            {event.description}
          </p>

          {event.keyFigures.length > 0 && (
            <div className="mb-6">
              <h3 className="flex items-center gap-2 text-sm font-medium text-gold mb-3">
                <Users className="w-4 h-4" />
                重要人物
              </h3>
              <div className="flex flex-wrap gap-2">
                {event.keyFigures.map((figure, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 bg-white/5 hover:bg-white/10 rounded-full text-sm text-gray-300 transition-colors"
                  >
                    {figure}
                  </span>
                ))}
              </div>
            </div>
          )}

          {event.achievements.length > 0 && (
            <div>
              <h3 className="flex items-center gap-2 text-sm font-medium text-gold mb-3">
                <Trophy className="w-4 h-4" />
                历史成就
              </h3>
              <ul className="space-y-2">
                {event.achievements.map((achievement, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-300 text-sm">
                    <span className="text-gold mt-1">•</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="h-1 bg-gradient-to-r from-gold/50 via-gold to-gold/50" />
      </div>
    </div>
  );
};
