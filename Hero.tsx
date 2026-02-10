import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center text-center px-4 pt-32 pb-20 z-10">
      
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-yellow-900/20 blur-[120px] rounded-full pointer-events-none mix-blend-screen" />

      {/* Floating Hearts */}
      <div className="absolute top-1/4 left-1/4 animate-float opacity-30">
        <Heart className="w-8 h-8 text-mystic-red fill-mystic-red" />
      </div>
      <div className="absolute bottom-1/4 right-1/4 animate-float opacity-30" style={{ animationDelay: '2s' }}>
        <Heart className="w-6 h-6 text-mystic-red fill-mystic-red" />
      </div>

      <div className="max-w-4xl mx-auto space-y-10 animate-float relative z-10">
        
        {/* Top Ornament */}
        <div className="flex flex-col items-center space-y-4 opacity-80">
          <div className="w-[1px] h-32 bg-gradient-to-b from-transparent via-mystic-gold to-transparent opacity-60"></div>
          <Heart className="w-5 h-5 text-mystic-red animate-pulse-slow fill-mystic-red" />
        </div>

        <div className="space-y-4">
            <div className="flex items-center justify-center space-x-4 text-mystic-gold tracking-[0.2em] text-xs md:text-sm uppercase font-heading">
            <Sparkles className="w-3 h-3" />
            <span>A Love Letter From LyDaPotato</span>
            <Sparkles className="w-3 h-3" />
            </div>

            <h1 className="font-heading text-7xl md:text-8xl lg:text-9xl text-transparent bg-clip-text bg-gradient-to-b from-rose-100 via-red-400 to-red-950 text-glow leading-[0.9] tracking-tighter py-4">
            Being In Love
            </h1>

            <div className="max-w-2xl mx-auto pt-8">
              <p className="font-body text-xl md:text-2xl text-gray-300 italic leading-relaxed">
              "Bạn không thể yêu người khác nếu không biết cách yêu chính mình" - và đó là cú lừa khiến mình nhiều năm trời lao vào phát triển bản thân, chặn đứng mọi con đường tình yêu có thể đến trong cuộc sống...
              </p>
            </div>
        </div>
      </div>
    </section>
  );
};