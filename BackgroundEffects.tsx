import React from 'react';

export const BackgroundEffects: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-mystic-950">
      {/* Texture */}
      <div className="absolute inset-0 opacity-10 bg-paper-texture mix-blend-overlay"></div>
      
      {/* Vignette - Fixed radial gradient syntax */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-mystic-950/80 to-black"></div>

      {/* Subtle Fog */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-mystic-900/30 to-transparent"></div>

      {/* Floating Elements */}
      <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-yellow-900/10 rounded-full blur-[100px] animate-pulse-slow"></div>
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-mystic-gold/10 rounded-full blur-[80px] animate-pulse-slow" style={{ animationDelay: '3s' }}></div>
    </div>
  );
};