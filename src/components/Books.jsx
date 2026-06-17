import { bookInfo } from '../data';

export default function Books() {
  return (
    <section id="books" className="relative py-24 lg:py-32 overflow-hidden" style={{ background: 'linear-gradient(180deg, #2B245D 0%, #3B3070 100%)' }}>
      
      {/* Scroll unroll effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 bg-gradient-to-b from-bright-gold to-transparent h-32 opacity-20 animate-scrollUnroll"></div>

      {/* Revelation burst */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-4 h-4 bg-bright-gold rounded-full animate-revelationBurst"></div>
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-4 h-4 bg-sunset-orange rounded-full animate-revelationBurst" style={{ animationDelay: '0.5s' }}></div>

      {/* Celestial orbit */}
      <div className="absolute top-1/4 right-1/4 w-48 h-48 hidden lg:block">
        <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-bright-gold rounded-full animate-celestialOrbit"></div>
      </div>

      {/* Divine wisdom particles */}
      {[...Array(6)].map((_, i) => (
        <div key={i} className="absolute w-1 h-1 bg-bright-gold/50 rounded-full animate-crossSparkle"
          style={{ left: `${15 + i * 12}%`, top: `${30 + (i % 3) * 25}%`, animationDelay: `${i * 0.5}s` }}></div>
      ))}

      <div className="absolute top-20 left-20 w-48 h-48 bg-royal-purple/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-64 h-64 bg-bright-gold/5 rounded-full blur-3xl"></div>
      
      <div className="relative w-full max-w-6xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 reveal">
          <span className="text-bright-gold text-sm uppercase tracking-[0.3em] font-semibold">Featured Book</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-warm-white mt-4">{bookInfo.title}</h2>
          <div className="flex items-center justify-center gap-3 mt-5">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-royal-purple/60"></span>
            <span className="w-2 h-2 bg-bright-gold rounded-full animate-pulseSoft"></span>
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-sunset-orange/60"></span>
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          
          {/* Book Cover - vernon.jpg */}
          <div className="lg:col-span-2 flex justify-center lg:justify-end reveal">
            <div className="relative group w-72 sm:w-80 md:w-96 lg:w-full max-w-[380px]">
              <div className="absolute -inset-6 bg-gradient-to-br from-royal-purple/20 to-bright-gold/15 rounded-2xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
              <div className="relative transform transition-all duration-700 group-hover:scale-105 group-hover:-rotate-2">
                <div className="w-full aspect-[2/3] shadow-2xl rounded-xl overflow-hidden border-2 border-bright-gold/20 group-hover:border-sunset-orange/40 transition-all duration-500">
                  
                  {/* Book Cover Image - vernon.jpg */}
                  <img 
                    src={bookInfo.coverImage} 
                    alt={bookInfo.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = `
                        <div class="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-royal-purple/30 via-deep-indigo/50 to-sunset-orange/20 p-10 text-center">
                          <span class="text-7xl mb-4">📜</span>
                          <div class="text-3xl lg:text-4xl font-serif font-bold text-bright-gold mb-3">The Revelation</div>
                          <div class="text-lg font-serif text-warm-white/80">of Revelation</div>
                          <div class="w-16 h-0.5 bg-gradient-to-r from-royal-purple via-bright-gold to-sunset-orange rounded-full my-4"></div>
                          <div class="text-base text-warm-white/60">Kenrick Vernon</div>
                          <div class="mt-4 px-4 py-1.5 border border-bright-gold/30 rounded-full text-xs text-bright-gold">Biblical Studies</div>
                        </div>
                      `;
                    }}
                  />
                  
                  {/* Hover shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
                </div>
                
                {/* Book spine effect */}
                <div className="absolute top-0 -left-3 w-3 h-full bg-gradient-to-r from-royal-purple/30 to-royal-purple/10 rounded-l-sm hidden lg:block"></div>
                
                {/* Bottom shadow */}
                <div className="absolute -bottom-4 left-4 right-4 h-4 bg-black/20 blur-md rounded-full hidden lg:block"></div>
              </div>
              
              {/* Floating accent gems */}
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-bright-gold/30 rounded-full blur-md animate-float hidden lg:block"></div>
              <div className="absolute -bottom-4 -left-4 w-10 h-10 bg-royal-purple/20 rounded-full blur-md animate-float hidden lg:block" style={{ animationDelay: '1.5s' }}></div>
            </div>
          </div>

          {/* Book Details */}
          <div className="lg:col-span-3 space-y-8 reveal" style={{ transitionDelay: '200ms' }}>
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-5 py-2.5 bg-sunset-orange/15 text-bright-gold border border-sunset-orange/20 rounded-full text-sm font-semibold">{bookInfo.genre}</span>
              <span className="text-warm-white/50 text-sm">{bookInfo.availability}</span>
            </div>

            <blockquote className="relative pl-8 border-l-4 border-bright-gold">
              <p className="italic font-serif text-2xl md:text-3xl text-warm-white/80 leading-relaxed">"{bookInfo.quote}"</p>
              <div className="mt-3 w-16 h-1 bg-gradient-to-r from-royal-purple via-bright-gold to-sunset-orange rounded-full"></div>
            </blockquote>

            <div className="bg-card-bg border border-bright-gold/10 rounded-2xl p-8 lg:p-10 shadow-xl">
              <div className="space-y-5">
                {bookInfo.description.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-text-dark/70 leading-relaxed text-base md:text-lg font-light">{paragraph}</p>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-bright-gold text-sm uppercase tracking-wider font-semibold mb-4">Themes</h3>
              <div className="flex flex-wrap gap-3">
                {bookInfo.themes.map((theme, index) => (
                  <span key={index} className="px-5 py-3 bg-royal-purple/15 border border-royal-purple/10 text-warm-white/80 rounded-full text-sm font-medium hover:border-bright-gold/40 hover:bg-bright-gold/10 transition-all duration-300 cursor-default">{theme}</span>
                ))}
              </div>
            </div>

            <a href="#contact" className="group inline-flex items-center gap-3 px-10 py-5 bg-sunset-orange text-white font-semibold rounded-full hover:bg-golden-amber transition-all duration-300 shadow-xl hover:shadow-sunset-orange/30 transform hover:-translate-y-1 animate-pulseStrong">
              Get Your Copy
              <svg className="w-5 h-5 transition-all duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}