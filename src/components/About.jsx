import { authorInfo } from '../data';

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden bg-deep-indigo">
      {/* Scripture reveal lines */}
      <div className="absolute inset-0 opacity-[0.02]">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-px bg-gradient-to-r from-transparent via-bright-gold to-transparent animate-scriptureReveal"
            style={{ marginTop: `${15 + i * 18}%`, animationDelay: `${i * 0.3}s` }}></div>
        ))}
      </div>

      {/* Angelic wing glow */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-bright-gold/10 rounded-full blur-2xl animate-angelicWings hidden lg:block"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-sunset-orange/10 rounded-full blur-2xl animate-angelicWings hidden lg:block" style={{ animationDelay: '2s' }}></div>

      {/* Holy glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-bright-gold/5 rounded-full blur-3xl animate-holyGlow"></div>

      <div className="absolute top-0 right-0 w-96 h-96 bg-royal-purple/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-bright-gold/5 rounded-full blur-3xl"></div>
      
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-64 h-64 bg-bright-gold/5 rounded-full blur-3xl animate-revelationLight"></div>

      {/* Floating scroll icons */}
      {[...Array(4)].map((_, i) => (
        <div key={i} className="absolute text-2xl opacity-10 animate-etherealFloat hidden lg:block"
          style={{ left: `${8 + i * 25}%`, top: `${20 + (i % 2) * 50}%`, animationDelay: `${i * 1.5}s` }}>📜</div>
      ))}
      
      <div className="relative w-full max-w-4xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 reveal">
          <span className="text-bright-gold text-sm uppercase tracking-[0.3em] font-semibold">Biblical Scholar • Author</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-warm-white mt-4">About the Author</h2>
          <div className="flex items-center justify-center gap-3 mt-5">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-royal-purple/60"></span>
            <span className="w-2 h-2 bg-bright-gold rounded-full animate-pulseSoft"></span>
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-sunset-orange/60"></span>
          </div>
        </div>

        <div className="space-y-8 reveal" style={{ transitionDelay: '200ms' }}>
          <div className="text-center mb-8">
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-warm-white">Kenrick Vernon</h3>
            <p className="text-bright-gold text-sm uppercase tracking-[0.2em] font-medium mt-1">Independent Scholar • Critical Thinker • Truth Seeker</p>
            <div className="w-20 h-0.5 bg-gradient-to-r from-royal-purple via-bright-gold to-sunset-orange rounded-full mt-3 mx-auto"></div>
          </div>

          <div className="bg-card-bg border border-bright-gold/10 rounded-2xl p-8 lg:p-10 shadow-xl hover:shadow-2xl transition-all duration-500">
            {[
              { title: 'A Scholarly Journey', content: 'Kenrick Vernon is an independent biblical scholar and researcher whose work focuses on demystifying the complex symbolism found in religious texts. His approach combines rigorous historical analysis with a deep respect for spiritual inquiry, creating a unique bridge between academic scholarship and accessible reading.' },
              { title: 'Challenging Tradition', content: 'For years, Vernon studied the Book of Revelation with growing skepticism about traditional interpretations. What began as personal curiosity evolved into a comprehensive investigation that would challenge everything he thought he knew about biblical prophecy.' },
              { title: 'The Revelation', content: '"The Revelation of Revelation" represents the culmination of Vernon\'s journey—a work that dares to ask difficult questions about one of Christianity\'s most sacred texts. Rather than dismissing the book outright, he approaches it with scholarly precision.' },
            ].map((section, index) => (
              <div key={index} className={`${index > 0 ? 'mt-6 pt-6 border-t border-bright-gold/10' : ''}`}>
                <h4 className="text-sunset-orange text-xs uppercase tracking-[0.2em] font-semibold mb-3 flex items-center gap-2">
                  <span className="w-4 h-px bg-royal-purple/40"></span>
                  {section.title}
                </h4>
                <p className="text-text-dark/70 leading-relaxed text-base lg:text-lg font-light">{section.content}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {authorInfo.highlights.map((item, index) => (
              <div key={index} className="flex items-center gap-2 p-3 bg-royal-purple/10 border border-royal-purple/10 rounded-lg hover:border-bright-gold/30 hover:bg-royal-purple/20 transition-all duration-300">
                <span className="w-1.5 h-1.5 bg-bright-gold rounded-full flex-shrink-0 animate-pulseSoft" style={{ animationDelay: `${index * 0.3}s` }}></span>
                <span className="text-warm-white/70 text-sm">{item}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-3 pt-2">
            <div className="w-12 h-px bg-gradient-to-r from-royal-purple to-transparent"></div>
            <p className="text-bright-gold font-serif italic text-lg">— Kenrick Vernon</p>
            <div className="w-12 h-px bg-gradient-to-l from-royal-purple to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
}