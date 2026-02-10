import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 py-20 text-center text-gray-700 font-body text-sm bg-black/50 backdrop-blur-md border-t border-white/5">
      <div className="max-w-2xl mx-auto px-4 space-y-4">
        <p className="italic text-lg text-gray-500">
          "Tình yêu là một lựa chọn mà ta đưa ra mỗi ngày."
        </p>
        <p className="text-xs uppercase tracking-widest opacity-50">© 2026 LyDaPotato.</p>
      </div>
    </footer>
  );
};