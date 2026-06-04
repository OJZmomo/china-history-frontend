import { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { Timeline } from './components/Timeline';
import { EventCard } from './components/EventCard';
import { DynastyCard } from './components/DynastyCard';
import type { HistoricalEvent } from './types/history';
import { dynasties, eras } from './data/historyData';
import { Crown, BookMarked, Globe, TrendingUp } from 'lucide-react';

function App() {
  const [selectedEvent, setSelectedEvent] = useState<HistoricalEvent | null>(null);

  const handleEventSelect = (event: HistoricalEvent) => {
    setSelectedEvent(event);
  };

  const handleCloseEvent = () => {
    setSelectedEvent(null);
  };

  return (
    <div className="min-h-screen">
      <HeroSection />

      <section id="timeline" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold" />
              <BookMarked className="w-6 h-6 text-gold" />
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">历史时间线</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              穿越时空，见证中国历史上的重要时刻，从夏朝建立到新中国成立
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-gradient-to-r from-gold/20 via-gold/50 to-gold/20" />
            <Timeline onEventSelect={handleEventSelect} selectedEvent={selectedEvent} />
          </div>
        </div>
      </section>

      <section id="dynasties" className="py-16 px-4 bg-gradient-to-b from-transparent via-white/5 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold" />
              <Crown className="w-6 h-6 text-gold" />
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">主要朝代</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              了解中国历史上各个朝代的兴衰更替，感受中华文明的延续与发展
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {dynasties.map((dynasty) => (
              <DynastyCard key={dynasty.id} dynasty={dynasty} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold" />
              <Globe className="w-6 h-6 text-gold" />
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">历史分期</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              中国历史可以分为几个主要阶段，每个阶段都有其独特的特征
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {eras.map((era) => (
              <div 
                key={era.id}
                className="relative rounded-xl p-6 bg-gradient-to-br from-white/5 to-white/2 border border-white/10 hover:border-gold/30 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{era.name}</h3>
                    <p className="text-sm text-gray-400">
                      {era.startYear < 0 ? `公元前${Math.abs(era.startYear)}年` : `公元${era.startYear}年`} 
                      - 
                      {era.endYear < 0 ? `公元前${Math.abs(era.endYear)}年` : `公元${era.endYear}年`}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-gold" />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {era.characteristics.map((char, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-white/5 rounded-full text-sm text-gray-300"
                    >
                      {char}
                    </span>
                  ))}
                </div>

                {era.dynasties.length > 0 && (
                  <div>
                    <p className="text-xs text-gray-500 mb-2">包含朝代</p>
                    <div className="flex flex-wrap gap-2">
                      {era.dynasties.map((dynastyId) => {
                        const dynasty = dynasties.find(d => d.id === dynastyId);
                        return dynasty ? (
                          <span 
                            key={dynastyId}
                            className="px-2 py-1 rounded-full text-xs"
                            style={{ 
                              backgroundColor: dynasty.color + '20',
                              color: dynasty.color
                            }}
                          >
                            {dynasty.name}
                          </span>
                        ) : null;
                      })}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-8 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-500 text-sm">
            © 2024 中国历史长河 | 上下五千年，文明永流传
          </p>
        </div>
      </footer>

      {selectedEvent && (
        <EventCard event={selectedEvent} onClose={handleCloseEvent} />
      )}
    </div>
  );
}

export default App;
