import React from 'react';
import { Play, Heart, Gift } from 'lucide-react';

const modules = [
  {
    id: "I",
    title: "Re-learning Love",
    sub: "Học lại định nghĩa đúng về tình yêu",
    why: "Phần lớn chúng ta chưa từng được dạy tình yêu thực sự là gì. Chúng ta yêu dựa trên niềm tin vay mượn từ gia đình, xã hội, trải nghiệm cũ — nên rất dễ nhầm lẫn giữa yêu, sợ mất, kiểm soát, hoặc né tránh.",
    result: "Bạn hiểu đúng định nghĩa về tình yêu. Biết phân biệt đâu là yêu, đâu là những hành vi đội lốt tình yêu. Từ đó, bạn có nền tảng rõ ràng để nhìn lại toàn bộ trải nghiệm tình cảm của mình."
  },
  {
    id: "II",
    title: "Seeing Your Pattern",
    sub: "Nhìn rõ attachment style của bản thân",
    why: "Bạn không thể thay đổi điều mà bạn không nhận ra. Attachment style là cách bạn tự động yêu và phản ứng trong mối quan hệ, nhưng đa số mọi người không hề biết mình đang vận hành theo kiểu nào.",
    result: "Bạn hiểu attachment style là gì. Xác định được attachment style của chính mình. Nhận ra vì sao bạn thường yêu theo cách quen thuộc đó — mà không tự trách hay cố sửa mình."
  },
  {
    id: "III",
    title: "Being in Love",
    sub: "Nhìn lại cách bạn đang được yêu",
    why: "Rất nhiều người tin rằng: “Không có thứ mình muốn = không được yêu.” Điều này khiến chúng ta bỏ lỡ rất nhiều hình thức yêu đang hiện diện trong cuộc sống — từ những người xung quanh, từ chính bản thân, và từ cuộc đời.",
    result: "Bạn học cách chịu trách nhiệm với góc nhìn của mình về tình yêu. Mở mắt để thấy nhiều hình thức yêu khác nhau đang tồn tại trong đời sống. Nhận ra rằng, bạn có thể đã đang ở trong tình yêu, chỉ là chưa từng gọi tên nó."
  }
];

export const WorkshopDetails: React.FC = () => {
  return (
    <section className="relative py-24 px-4 z-10">
      
      {/* Decorative Hearts */}
      <div className="absolute top-20 left-10 opacity-20 animate-float pointer-events-none">
          <Heart className="w-16 h-16 text-mystic-red fill-mystic-red" />
      </div>
       <div className="absolute bottom-1/3 right-10 opacity-20 animate-float pointer-events-none" style={{animationDelay: '3s'}}>
          <Heart className="w-10 h-10 text-mystic-red fill-mystic-red" />
      </div>

      <div className="max-w-6xl mx-auto space-y-24">
        
        {/* Header - Reordered as requested */}
        <div className="text-center space-y-12">
            
            <div className="max-w-3xl mx-auto leading-relaxed space-y-6">
                <p className="font-heading text-2xl md:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-mystic-red italic font-medium">
                    Một điều đặc biệt dịp Valentines này…
                </p>
                <p className="font-body text-lg md:text-xl text-yellow-100/80">
                    Mời bạn đến với <strong className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-mystic-red font-bold">BEING IN LOVE</strong> - một workshop về tình yêu, giúp bạn hiểu đúng định nghĩa về tình yêu, xác định kiểu kết nối của bản thân, và khai thông năng lượng tình yêu trong cuộc sống thông qua:
                </p>
            </div>

            <h3 className="font-heading text-4xl md:text-6xl text-white">
                3 bước <span className="text-mystic-gold italic">nhận ra tình yêu</span>
            </h3>
        </div>

        {/* 3 Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {modules.map((mod) => (
            <div key={mod.id} className="relative group">
              <div className="absolute inset-0 bg-gradient-to-b from-mystic-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-sm"></div>
              <div className="relative h-full p-8 border border-mystic-gold/20 bg-black/40 backdrop-blur-sm space-y-6 hover:border-mystic-gold/50 transition-colors duration-300">
                
                <div className="flex justify-between items-start">
                  <span className="font-heading text-6xl text-mystic-gold/20 font-bold">{mod.id}</span>
                  {/* Removed Sparkles Icon from here */}
                </div>
                
                <div>
                  <h4 className="font-heading text-2xl text-white mb-1">{mod.title}</h4>
                  <p className="font-heading text-lg text-mystic-gold italic">{mod.sub}</p>
                </div>

                <div className="space-y-4 pt-4 border-t border-mystic-gold/10">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-mystic-gold/60 mb-1 block font-bold">Tại sao cần học?</span>
                    <p className="font-body text-base text-yellow-50/80 leading-relaxed text-justify">{mod.why}</p>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-widest text-mystic-gold/60 mb-1 block font-bold">Kết quả đạt được</span>
                    <p className="font-body text-base text-white leading-relaxed text-justify">{mod.result}</p>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Deliverables Section with Visuals */}
        <div className="space-y-12">
            <div className="text-center">
              <h3 className="font-heading text-3xl md:text-4xl text-white mb-4">Trải Nghiệm & Quà Tặng</h3>
              <div className="w-24 h-[1px] bg-mystic-gold/50 mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              
              {/* Left Column: The Main Material */}
              <div className="space-y-8">
                <h4 className="font-heading text-2xl text-mystic-gold uppercase tracking-widest text-center lg:text-left pl-2 border-l-2 border-mystic-gold">Bạn Sẽ Nhận Được</h4>
                
                {/* Visual Item: Livestream */}
                <div className="group flex flex-col md:flex-row gap-6 bg-mystic-gold/5 p-6 rounded border border-mystic-gold/20 hover:border-mystic-gold/50 transition-colors">
                  {/* Thumbnail Visual */}
                  <div className="w-full md:w-48 aspect-video bg-black/80 rounded border border-mystic-red/30 flex items-center justify-center relative overflow-hidden group-hover:shadow-[0_0_20px_rgba(102,16,16,0.3)] transition-shadow">
                    <div className="absolute inset-0 bg-gradient-to-tr from-mystic-red/20 to-transparent"></div>
                    <Play className="w-10 h-10 text-mystic-red opacity-90 z-10 fill-mystic-red" />
                    <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/80 text-[10px] text-white border border-mystic-red/50 rounded">3:00:00</div>
                  </div>
                  
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider bg-white/10 text-yellow-100/70 rounded border border-white/20 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse shadow-[0_0_4px_rgba(239,68,68,0.8)]"></span>
                        Live Event
                      </span>
                    </div>
                    <h5 className="font-heading text-2xl text-white">Workshop Livestream</h5>
                    <p className="font-body text-base text-yellow-100/70">Tham gia trực tiếp, tương tác Q&A và truy cập bản record vĩnh viễn để xem lại bất cứ lúc nào.</p>
                  </div>
                </div>

                {/* Visual Item: PDF */}
                <div className="group flex flex-col md:flex-row gap-6 bg-mystic-gold/5 p-6 rounded border border-mystic-gold/20 hover:border-mystic-gold/50 transition-colors">
                   {/* Thumbnail Visual */}
                   <div className="w-full md:w-32 aspect-[3/4] bg-[#f5f5f0] rounded-sm relative shadow-lg transform group-hover:-translate-y-1 transition-transform duration-300">
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/10"></div>
                      <div className="p-3 flex flex-col h-full items-center justify-center text-center">
                        <span className="font-heading text-[#2c1810] text-xs font-bold mb-1">GUIDE</span>
                        <div className="w-8 h-8 rounded-full border border-[#2c1810] flex items-center justify-center mb-1">
                          <Heart className="w-4 h-4 text-mystic-red fill-mystic-red" />
                        </div>
                        <div className="w-full h-[1px] bg-[#2c1810]/20 my-1"></div>
                        <span className="font-heading text-[#2c1810] text-[10px] leading-tight">Attachment Styles</span>
                      </div>
                      {/* Corner fold */}
                      <div className="absolute top-0 right-0 border-t-[12px] border-r-[12px] border-t-white border-r-[#e0e0e0] drop-shadow"></div>
                   </div>

                   <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider bg-white/10 text-yellow-100/70 rounded border border-white/20">PDF Document</span>
                    </div>
                    <h5 className="font-heading text-2xl text-white">Mini Guide: Attachment Styles</h5>
                    <p className="font-body text-base text-yellow-100/70">Tài liệu hướng dẫn chi tiết giúp bạn xác định và làm việc với kiểu gắn kết của mình.</p>
                  </div>
                </div>

              </div>

              {/* Right Column: The Bonus */}
              <div className="relative space-y-8">
                <div className="absolute -inset-4 bg-gradient-to-b from-mystic-red/10 to-transparent rounded-lg -z-10 blur-xl"></div>
                <h4 className="font-heading text-2xl text-mystic-gold uppercase tracking-widest text-center lg:text-left pl-2 border-l-2 border-mystic-gold flex items-center gap-3">
                  <Gift className="w-5 h-5" />
                  Quà Tặng Độc Quyền
                </h4>

                <div className="bg-black/60 border border-mystic-gold/30 p-8 rounded-lg relative overflow-hidden">
                  
                  {/* Decorative ribbon effect - Full, Simple, Red */}
                  <div className="absolute top-0 right-0 w-56 h-56 overflow-hidden pointer-events-none z-20">
                    <div className="absolute top-12 -right-16 w-80 bg-mystic-red text-white text-base font-bold py-3 text-center rotate-45 shadow-xl border border-red-900/50 uppercase tracking-[0.2em]">
                      Bonus Gift
                    </div>
                  </div>

                  <div className="flex flex-col items-center text-center space-y-6 pt-4">
                    {/* Workbook Visual */}
                     <div className="relative w-40 aspect-[3/4] bg-[#1a0505] border border-mystic-gold/40 rounded shadow-2xl flex flex-col items-center py-6 px-4 group-hover:scale-105 transition-transform">
                        <div className="absolute inset-0 border border-mystic-gold/20 m-1"></div>
                        <span className="font-heading text-mystic-gold text-xs tracking-[0.2em] mb-4">WORKBOOK</span>
                        <h6 className="font-heading text-white text-xl leading-tight mb-2">Being<br/>In Love</h6>
                        <Heart className="w-6 h-6 text-mystic-red animate-pulse mt-auto fill-mystic-red" />
                     </div>

                     <div className="space-y-4">
                        <h5 className="font-heading text-3xl text-white">Being In Love Workbook</h5>
                        <ul className="text-left space-y-3 font-body text-base text-yellow-100/80">
                          <li className="flex items-start gap-3">
                            <Heart className="w-4 h-4 text-mystic-gold mt-1 shrink-0 fill-mystic-gold" />
                            <span>Bộ câu hỏi khám phá bản thân</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <Heart className="w-4 h-4 text-mystic-gold mt-1 shrink-0 fill-mystic-gold" />
                            <span>Hướng dẫn tạo những câu affirmation về self-love bằng AI</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <Heart className="w-4 h-4 text-mystic-gold mt-1 shrink-0 fill-mystic-gold" />
                            <span>Hướng dẫn làm việc với bản thân trong tình huống nhạy cảm về giá trị bản thân</span>
                          </li>
                        </ul>
                     </div>
                  </div>
                </div>

              </div>

            </div>
        </div>

      </div>
    </section>
  );
};