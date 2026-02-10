import React, { useState } from 'react';
import { Heart, Quote } from 'lucide-react';

export const Story: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative px-4 py-20 z-10 flex justify-center">
      {/* Paper Container */}
      <div className="relative max-w-3xl w-full bg-paper shadow-[0_0_50px_rgba(0,0,0,0.5)] transform md:rotate-1">
        
        {/* Paper Texture Overlay */}
        <div className="absolute inset-0 bg-crumpled-paper opacity-40 pointer-events-none mix-blend-multiply"></div>
        
        {/* Paper Fold/Shadow effects */}
        <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.05)] pointer-events-none"></div>

        {/* Content Area */}
        <div className="relative p-8 md:p-16 text-[#2c1810] space-y-8">
          
          {/* Letter Header */}
          <div className="flex justify-between items-end border-b-2 border-mystic-red/20 pb-6 mb-8">
            <div className="font-heading text-xl md:text-2xl text-mystic-red uppercase tracking-widest font-bold">
              From the desk of LyDaPotato
            </div>
            <Heart className="w-8 h-8 text-mystic-red fill-mystic-red opacity-80" />
          </div>

          {/* Body Text - Changed to Heading Font (Playfair Display) for readability and vibe */}
          <div className="font-heading text-lg md:text-xl leading-relaxed md:leading-[2] tracking-wide text-justify space-y-6">
            
            <p className="font-bold text-3xl md:text-4xl mb-6 text-mystic-red text-center italic">Yêu là gì?</p>
            
            <p>
              Loài người cả đời chỉ quẩn quanh bởi 2 thứ: <strong className="text-mystic-red text-xl">Tình</strong> và <strong className="text-mystic-red text-xl">Tiền</strong>.
            </p>
            
            <p>
              Nhưng nực cười là, gia đình và xã hội chưa bao giờ thực sự dạy chúng ta yêu là gì, tình yêu lành mạnh là như thế nào.
            </p>

            <p>
              Chúng ta chỉ được dạy kiếm việc làm tốt, chưa bao giờ được dạy xây dựng mối quan hệ với tiền, thu hút dòng tiền, điều khiển dòng tiền.
            </p>

            <p className="italic text-mystic-red/80">Mình đã nói quá nhiều về tiền. Nhân dịp Valentines sắp đến, hãy trò chuyện về tình yêu.</p>

            <div className="relative py-8 px-4 md:px-8 my-8">
                <Quote className="absolute top-0 left-0 w-12 h-12 text-mystic-red/10 transform -scale-x-100" />
                <blockquote className="relative z-10 text-center text-2xl md:text-3xl text-mystic-red font-bold leading-normal">
                “Bạn không thể yêu người khác nếu không biết cách yêu chính mình”
                </blockquote>
                <Quote className="absolute bottom-0 right-0 w-12 h-12 text-mystic-red/10" />
            </div>

            <p>
              Nghe theo tư tưởng đó, mình lao vào điên cuồng phát triển bản thân, tìm cách yêu chính mình, <span className="underline decoration-mystic-red/30 decoration-2 underline-offset-4">chủ động chặn mọi con đường tình yêu có thể đến</span>.
            </p>

            <p>
              Vô tình khiến bản thân rơi vào vòng lặp không lối thoát, nhìn đâu cũng thấy chính mình chưa hoàn thiện, làm gì cũng thấy mình yêu mình chưa đủ.
            </p>

            <p>
              Cho đến khi đến một ngày mình ngô nghê nhận ra, mình thật ra cũng chưa biết định nghĩa rõ ràng “yêu” là gì…
            </p>

            <div className="bg-[#2c1810]/5 p-6 rounded-sm border-l-4 border-mystic-red italic space-y-3 text-base md:text-lg text-[#4a2c20]">
               <p>Hành vi phát triển bản thân tưởng là yêu, nhưng đồng thời cũng là <strong className="text-mystic-red">chối bỏ chính mình</strong>.</p>
               <p>Hành vi cho bản thân mình mọi thứ tưởng là yêu, nhưng đồng thời cũng là <strong className="text-mystic-red">nuông chiều yếu đuối</strong>.</p>
               <p>Hành vi không cho phép ai bước vào cuộc sống tưởng là yêu, nhưng nó chính là <strong className="text-mystic-red">nỗi sợ</strong> để người khác thấy những điều không hoàn hảo…</p>
            </div>

            <div className="py-4 text-center">
                <p className="font-bold text-4xl text-mystic-red uppercase tracking-widest">Mình sai.</p>
            </div>

            <p>Mình học lại định nghĩa đúng về yêu.</p>

            <p>
              Và mình điều chỉnh lại niềm tin: <span className="bg-mystic-red/10 px-2 py-1 rounded">“Mình có thể có tình yêu lành mạnh trên hành trình yêu bản thân”.</span>
            </p>

            <p className="font-bold text-xl text-mystic-red">Từ đó, tình yêu tràn ngập trong cuộc sống mình.</p>

            <div className="w-full flex items-center gap-4 opacity-30 my-8">
                <div className="h-[1px] bg-mystic-red flex-1"></div>
                <Heart className="w-4 h-4 text-mystic-red fill-mystic-red" />
                <div className="h-[1px] bg-mystic-red flex-1"></div>
            </div>

            <p>
              Vẫn khung cảnh cũ, con người cũ, nhưng kì lạ là trong mắt mình lại thấy một thứ mới: <strong className="text-mystic-red text-xl">Tình Yêu</strong>.
            </p>

            <p>
              Tình yêu còn xuất hiện ở những nơi bất ngờ, tình huống bất ngờ, con người bất ngờ.
            </p>

            <p>
              Nếu tình yêu từ 1 người đã khiến bạn dịu lại, hãy tưởng tượng việc <strong className="text-mystic-red">được yêu ngập tràn bởi cả Vũ Trụ</strong> sẽ như thế nào?
            </p>

            <p>
              Mình không đủ ngôn từ để diễn tả được cảm giác đó, chỉ biết rằng nó rất diệu kỳ.
            </p>

            <p className="italic text-[#4a2c20]">
              "Hãy tưởng tượng bạn có thế lực chống lưng cực kỳ mạnh, dù bạn có là kiểu người như thế nào, vẫn có thể tung hoành dám bước ra thế giới để có được thứ bạn muốn."
            </p>

            <p>
              Mình hiện tại vẫn chưa đủ duyên để có một người đồng hành trong một mối quan hệ cam kết lâu dài, nhưng không vì vậy mà cuộc sống thiếu tình yêu.
            </p>

            <p>
              Mình vẫn bước trên hành trình của mình, học cách yêu mình (bởi mình cũng khá bất ngờ về bản thân, có nhiều thứ khiến mình ngỡ ngàng, dở khóc dở cười, yêu em này thấy cũng mệt hihi).
            </p>

            <p>
              Mình vẫn theo đuổi mục tiêu riêng, cho đến khi đủ duyên để theo đuổi mục tiêu chung cùng một người khác.
            </p>

            <div className="mt-16 text-right relative flex justify-end">
              {!imgError ? (
                <img 
                  src="/signature.png" 
                  alt="LyDaPotato Signature" 
                  className="w-48 md:w-64 rotate-[-5deg] hover:scale-105 transition-transform origin-right object-contain mix-blend-multiply"
                  style={{ 
                    // Adjusted filter to turn black ink to #661010
                    filter: 'invert(13%) sepia(66%) saturate(5496%) hue-rotate(349deg) brightness(91%) contrast(97%)',
                    opacity: 0.9 
                  }}
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="relative">
                  <span className="font-handwriting text-5xl md:text-7xl text-mystic-red pr-4 block rotate-[-5deg] hover:scale-105 transition-transform origin-right cursor-default">
                    LyDaPotato
                  </span>
                  <div className="absolute -bottom-4 right-0 w-32 h-2 bg-mystic-red/10 rounded-full blur-sm rotate-[-5deg]"></div>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};