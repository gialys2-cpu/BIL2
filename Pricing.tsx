import React, { useState } from 'react';
import { Feather, Heart, Calendar, Clock, Youtube } from 'lucide-react';

export const Pricing: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const [qrError, setQrError] = useState(false);

  return (
    <section id="pricing" className="relative py-24 px-4 z-10 flex flex-col items-center">
       
       {/* Background hearts */}
      <div className="absolute top-10 left-10 opacity-10">
        <Heart className="w-20 h-20 text-mystic-red fill-mystic-red" />
      </div>

      <div className="max-w-xl w-full text-center space-y-12 relative z-10">
        
        {/* Invitation Card */}
        <div className="relative p-8 md:p-12 bg-black/80 backdrop-blur-xl border border-mystic-gold/30 rounded-sm shadow-2xl shadow-mystic-gold/10 group overflow-hidden">
            
            {/* Corner decorations */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-mystic-gold/40 rounded-tl-lg"></div>
            <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-mystic-gold/40 rounded-tr-lg"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-mystic-gold/40 rounded-bl-lg"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-mystic-gold/40 rounded-br-lg"></div>

            <h3 className="font-heading text-3xl md:text-4xl text-white mb-2">Giữ Chỗ Của Bạn</h3>
            <div className="w-12 h-[1px] bg-mystic-gold mx-auto mb-8"></div>
            
            {/* Event Details with Icons - Red Theme */}
            <div className="flex flex-col gap-4 mb-10 items-center">
                <div className="flex items-center gap-3 text-yellow-100/90 font-body text-lg group/item hover:text-white transition-colors">
                    <Calendar className="w-5 h-5 text-mystic-red group-hover/item:scale-110 transition-transform" />
                    <span>13/02/2026</span>
                </div>
                <div className="flex items-center gap-3 text-yellow-100/90 font-body text-lg group/item hover:text-white transition-colors">
                    <Clock className="w-5 h-5 text-mystic-red group-hover/item:scale-110 transition-transform" />
                    <span>7:00 PM</span>
                </div>
                <div className="flex items-center gap-3 text-yellow-100/90 font-body text-lg group/item hover:text-white transition-colors">
                    <Youtube className="w-5 h-5 text-mystic-red fill-current group-hover/item:scale-110 transition-transform" />
                    <span>YouTube Livestream</span>
                </div>
            </div>

            {/* Pricing Section */}
            <div className="mb-10 space-y-6">
                 {/* Enhanced Urgency Badge */}
                <div className="inline-flex items-center gap-3 px-6 py-2 border border-mystic-red/60 rounded-full bg-gradient-to-r from-mystic-950/80 to-mystic-red/20 mb-2 animate-pulse shadow-[0_0_20px_rgba(102,16,16,0.4)] hover:shadow-[0_0_30px_rgba(220,38,38,0.6)] transition-shadow cursor-default">
                    <div className="relative flex items-center justify-center">
                        <div className="w-3 h-3 bg-red-500 rounded-full animate-ping absolute opacity-75"></div>
                        <div className="w-2.5 h-2.5 bg-red-500 rounded-full relative shadow-[0_0_10px_#ef4444]"></div>
                    </div>
                    <span className="font-heading text-sm md:text-base text-red-200 tracking-[0.2em] uppercase font-bold">24h Early Bird Offer</span>
                </div>

                <div className="flex flex-col items-center gap-1">
                    <p className="font-body text-mystic-red line-through text-xl decoration-mystic-red/60 font-medium">555,000 VNĐ</p>
                    <p className="font-heading text-6xl text-white gold-glow">111,000<span className="text-xl align-top text-yellow-500 ml-1">VNĐ</span></p>
                </div>
            </div>

            {/* QR Code Section */}
            <div className="space-y-6">
                <div className="bg-white p-3 rounded-lg mx-auto max-w-[240px] shadow-lg shadow-mystic-gold/5 relative group/qr">
                    {/* Glow effect behind QR */}
                    <div className="absolute -inset-1 bg-gradient-to-tr from-mystic-gold/40 to-mystic-red/40 rounded-xl blur opacity-20 group-hover/qr:opacity-50 transition-opacity duration-500"></div>
                    
                    {!qrError ? (
                        <img 
                            src="/qr.png" 
                            alt="Payment QR Code" 
                            className="relative w-full h-auto rounded z-10 block"
                            onError={() => setQrError(true)}
                        />
                    ) : (
                        <div className="relative z-10 w-full aspect-square bg-gray-100 text-gray-800 flex flex-col items-center justify-center p-4 text-center border-2 border-dashed border-gray-300 rounded">
                            <span className="font-bold text-sm mb-2">MB Bank</span>
                            <span className="font-mono text-lg font-bold">010195358888</span>
                            <span className="text-xs mt-1">PHAN NGUYEN TINH GIA LY</span>
                        </div>
                    )}
                </div>

                {/* Transfer Instructions */}
                <div className="space-y-4 max-w-sm mx-auto w-full">
                    <div className="bg-mystic-gold/5 border border-mystic-gold/20 p-4 rounded-sm text-left relative overflow-hidden group hover:border-mystic-gold/40 transition-colors">
                        <div className="absolute top-0 left-0 w-1 h-full bg-mystic-gold/50 group-hover:h-full transition-all duration-300"></div>
                        <p className="text-[10px] uppercase tracking-widest text-mystic-gold mb-2 font-bold opacity-80">Nội dung chuyển khoản</p>
                        
                        {/* Flex container to keep content in one line */}
                        <div className="flex flex-row items-center justify-between gap-4">
                            <p className="font-mono text-lg sm:text-xl text-white font-bold tracking-tight whitespace-nowrap">BIL + Số điện thoại</p>
                            <span className="text-xs text-white/40 italic text-right leading-tight">(Ví dụ: BIL<br className="sm:hidden" /> 0912345678)</span>
                        </div>
                    </div>

                    <div className="text-sm text-yellow-100/60 font-body leading-relaxed px-2">
                        <p>
                            Gửi màn hình chuyển khoản đến Fanpage <strong className="text-white hover:text-mystic-red transition-colors cursor-pointer">LyDaPotato</strong> hoặc Instagram <strong className="text-white hover:text-mystic-red transition-colors cursor-pointer">@LyDaPotato</strong> để team xác nhận thông tin.
                        </p>
                    </div>
                </div>
            </div>
            
            <p className="text-[10px] text-yellow-100/30 mt-8 font-body italic">*Số lượng vé ưu đãi có hạn.</p>
        </div>

        {/* Signature */}
        <div className="pt-4 space-y-4 flex flex-col items-center">
            <div className="flex justify-center opacity-80">
                 <Feather className="w-8 h-8 text-mystic-red -rotate-12" />
            </div>
            <div className="transform -rotate-2 opacity-90 flex flex-col items-center">
                 <span className="font-heading text-xl text-mystic-red block mb-2">Love,</span>
                 {!imgError ? (
                    <img 
                      src="/signature.png" 
                      alt="LyDaPotato Signature" 
                      className="w-48 md:w-56 hover:scale-105 transition-transform object-contain mix-blend-multiply"
                      style={{ 
                        filter: 'invert(13%) sepia(66%) saturate(5496%) hue-rotate(349deg) brightness(91%) contrast(97%)' 
                      }}
                      onError={() => setImgError(true)}
                    />
                 ) : (
                    <span className="font-handwriting text-5xl md:text-6xl text-mystic-red block hover:scale-105 transition-transform cursor-default">LyDaPotato</span>
                 )}
            </div>
        </div>

      </div>
    </section>
  );
};