import React from 'react';
import { History, Scroll, Sparkles } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <div className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-red-Chinese/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
      </div>

      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(212, 175, 55, 0.3)" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-12 h-px bg-gradient-to-r from-transparent to-gold" />
          <Sparkles className="w-5 h-5 text-gold animate-pulse" />
          <span className="text-sm text-gold/80 uppercase tracking-widest">上下五千年</span>
          <Sparkles className="w-5 h-5 text-gold animate-pulse" />
          <div className="w-12 h-px bg-gradient-to-l from-transparent to-gold" />
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-shadow-gold">
          <span className="text-gold">中国</span>
          <span className="text-white">历史</span>
          <span className="text-gold">长河</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
          从远古时期到现代文明，探索华夏五千年的辉煌历史，感受中华文明的博大精深
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="#timeline"
            className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gold to-gold-dark text-ink font-medium rounded-full hover:shadow-lg hover:shadow-gold/30 transition-all duration-300 hover:scale-105"
          >
            <History className="w-5 h-5" />
            <span>探索时间线</span>
          </a>
          
          <a 
            href="#dynasties"
            className="group flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/20 rounded-full transition-all duration-300"
          >
            <Scroll className="w-5 h-5" />
            <span>朝代概览</span>
          </a>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-gold/50 flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-gold rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};
