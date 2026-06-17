import { authorInfo, bookInfo } from '../data';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #2B245D 0%, #4B3F8C 35%, #F97316 75%, #FFD34D 100%)' }}>
      
      {/* Sacred geometry rotating mandala */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-10 animate-sacredRotate hidden lg:block">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {[...Array(6)].map((_, i) => (
            <circle key={i} cx={100 + Math.cos(i * Math.PI/3) * 60} cy={100 + Math.sin(i * Math.PI/3) * 60} r="35" fill="none" stroke="#FFD34D" strokeWidth="1" />
          ))}
          <circle cx="100" cy="100" r="35" fill="none" stroke="#F97316" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Revelation light beams */}
      {[...Array(4)].map((_, i) => (
        <div key={i} className="absolute top-0 w-0.5 bg-gradient-to-b from-bright-gold via-sunset-orange to-transparent animate-revelationBeam"
          style={{ left: `${15 + i * 23}%`, height: '120%', animationDelay: `${i * 1.2}s` }}></div>
      ))}

      {/* Halo glow effect */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full animate-haloPulse"></div>

      {/* Floating geometric symbols */}
      {['⬡', '△', '◇', '○', '⬢'].map((symbol, i) => (
        <div key={i} className="absolute text-bright-gold/20 text-2xl animate-geometricFloat hidden lg:block"
          style={{ left: `${8 + i * 20}%`, top: `${15 + (i % 3) * 30}%`, animationDelay: `${i * 1.5}s` }}>{symbol}</div>
      ))}

      {/* Candle flicker orbs */}
      <div className="absolute top-20 right-20 w-60 h-60 bg-sunset-orange/15 rounded-full blur-3xl animate-candleFlicker"></div>
      <div className="absolute bottom-20 left-10 w-56 h-56 bg-royal-purple/20 rounded-full blur-3xl animate-candleFlicker" style={{ animationDelay: '1.5s' }}></div>

      {/* Ink bloom spots */}
      {[...Array(5)].map((_, i) => (
        <div key={i} className="absolute w-32 h-32 rounded-full animate-inkBloom"
          style={{
            left: `${10 + i * 20}%`, top: `${15 + (i % 2) * 50}%`,
            background: `radial-gradient(circle, rgba(75,63,140,0.15) 0%, transparent 70%)`,
            animationDelay: `${i * 0.4}s`
          }}></div>
      ))}

      {/* Orbiting rings */}
      <div className="absolute top-1/4 right-1/4 w-72 h-72 border border-bright-gold/10 rounded-full animate-spinSlow hidden lg:block"></div>
      <div className="absolute bottom-1/4 left-1/4 w-56 h-56 border border-warm-white/8 rounded-full animate-spinReverse hidden lg:block"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left - Content */}
          <div className="order-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-warm-white/10 backdrop-blur-sm border border-warm-white/20 rounded-full mb-8 animate-scaleInBounce">
              <span className="w-2 h-2 bg-bright-gold rounded-full animate-candleFlicker"></span>
              <span className="text-warm-white text-sm uppercase tracking-[0.2em] font-semibold">{bookInfo.genre}</span>
            </div>

            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight whitespace-nowrap animate-fadeInDown">
              <span className="text-warm-white">Kenrick </span>
              <span className="text-bright-gold">Vernon</span>
            </h1>

            <p className="text-xl md:text-2xl text-warm-white/80 italic font-serif max-w-lg mx-auto lg:mx-0 mb-4 animate-slideUpFade" style={{ animationDelay: '300ms' }}>
              "{authorInfo.tagline}"
            </p>

            <p className="text-warm-white/60 max-w-md mx-auto lg:mx-0 text-base leading-relaxed mb-10 animate-slideUpFade" style={{ animationDelay: '500ms' }}>
              {authorInfo.shortBio}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center animate-scaleInBounce" style={{ animationDelay: '800ms' }}>
              <a href="#books" className="group relative w-full sm:w-auto px-8 py-4 bg-sunset-orange text-white font-semibold rounded-full hover:bg-golden-amber transition-all duration-300 shadow-xl hover:shadow-sunset-orange/30 transform hover:-translate-y-1 hover:scale-105 overflow-hidden">
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"></span>
                <span className="relative flex items-center justify-center gap-2">Discover the Book
                  <svg className="w-5 h-5 transition-all duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </a>
              <a href="#about" className="w-full sm:w-auto px-8 py-4 border-2 border-warm-white/40 text-warm-white font-semibold rounded-full hover:bg-warm-white hover:text-deep-indigo transition-all duration-300">
                About the Author
              </a>
            </div>
          </div>

          {/* Right - Profile Card */}
          <div className="order-2 flex justify-center lg:justify-end animate-sealStamp" style={{ animationDelay: '400ms' }}>
            <div className="relative group perspective-1000">
              <div className="absolute -inset-6 bg-gradient-to-br from-bright-gold/20 to-sunset-orange/15 rounded-2xl blur-2xl opacity-40 group-hover:opacity-70 transition-all duration-700 animate-haloPulse"></div>
              
              <div className="absolute -inset-8">
                <div className="absolute inset-0 rounded-2xl border-2 border-bright-gold/20 animate-ping opacity-30" style={{ animationDuration: '3s' }}></div>
              </div>
              
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-card-bg rounded-2xl shadow-2xl overflow-hidden border border-bright-gold/30 transform transition-all duration-700 group-hover:scale-105 group-hover:-rotate-y-3">
                
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center relative">
                  <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-royal-purple via-bright-gold to-sunset-orange"></div>
                  
                  <div className="relative mb-6">
                    <div className="absolute inset-0 rounded-full border-2 border-dashed border-bright-gold/20 animate-spinSlow"></div>
                    <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-full border-2 border-royal-purple/30 flex items-center justify-center group-hover:scale-110 transition-all duration-700 overflow-hidden">
                      <img src={authorInfo.profileImage} alt={authorInfo.name} className="w-full h-full object-cover"
                        onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-royal-purple/20 to-bright-gold/15 flex items-center justify-center"><span class="text-5xl">📜</span></div>'; }} />
                    </div>
                  </div>
                  
                  <span className="text-3xl md:text-4xl font-serif font-bold text-deep-indigo mb-2 group-hover:text-sunset-orange transition-colors duration-500">KV</span>
                  <span className="text-text-muted text-sm uppercase tracking-[0.3em]">Kenrick Vernon</span>
                  <div className="mt-4 w-16 h-0.5 bg-gradient-to-r from-royal-purple via-bright-gold to-sunset-orange rounded-full group-hover:w-24 transition-all duration-700"></div>
                  <span className="text-text-muted/50 text-xs mt-4 uppercase tracking-wider">Biblical Scholar • Author</span>
                </div>
                
                <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-royal-purple/20 group-hover:border-bright-gold/60 transition-all duration-500"></div>
                <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-royal-purple/20 group-hover:border-bright-gold/60 transition-all duration-500"></div>
                <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-royal-purple/20 group-hover:border-bright-gold/60 transition-all duration-500"></div>
                <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-royal-purple/20 group-hover:border-bright-gold/60 transition-all duration-500"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <div className="w-8 h-12 mx-auto border-2 border-warm-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-bright-gold/80 rounded-full animate-candleFlicker"></div>
        </div>
      </div>
    </section>
  );
}