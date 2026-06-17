import { siteConfig } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="relative bg-dark-espresso py-16 px-6 border-t border-bright-gold/10 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-bright-gold to-transparent animate-holyGlow"></div>
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-4 h-4 bg-bright-gold rounded-full animate-revelationBurst"></div>
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-4 h-4 bg-sunset-orange rounded-full animate-revelationBurst" style={{ animationDelay: '0.7s' }}></div>
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-4 h-4 bg-golden-amber rounded-full animate-revelationBurst" style={{ animationDelay: '1.4s' }}></div>
      {[...Array(5)].map((_, i) => (
        <div key={i} className="absolute text-bright-gold/10 text-xl animate-etherealFloat"
          style={{ left: `${10 + i * 20}%`, top: `${30 + (i % 3) * 25}%`, animationDelay: `${i * 1}s` }}>✦</div>
      ))}
      <div className="absolute top-0 left-0 w-64 h-64 bg-royal-purple/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-bright-gold/5 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-5xl mx-auto">
        <div className="mb-14 flex justify-center">
          <a href="https://buy.stripe.com/7sY5kEdVm6vNfRU8Ey2kw07" target="_blank" rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-4 bg-gradient-to-r from-bright-gold via-yellow-300 to-bright-gold text-dark-espresso text-xl md:text-2xl font-bold py-7 px-16 md:py-8 md:px-20 rounded-full shadow-2xl shadow-bright-gold/20 transform transition-all duration-500 hover:scale-105 hover:shadow-bright-gold/50 animate-pulseStrong overflow-hidden">
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></span>
            <span className="relative flex items-center gap-3">
              <svg className="w-7 h-7 transition-all duration-500 group-hover:rotate-12 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Launch & Go-Live Portal
              <svg className="w-7 h-7 transition-all duration-500 group-hover:translate-x-2 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </a>
        </div>

        <div className="flex items-center justify-center gap-3 mb-10">
          <span className="h-px w-20 bg-gradient-to-r from-transparent to-bright-gold/20"></span>
          <span className="w-2.5 h-2.5 bg-bright-gold/50 rounded-full animate-pulseSoft"></span>
          <span className="h-px w-20 bg-gradient-to-l from-transparent to-bright-gold/20"></span>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <a href="#hero" className="font-display text-xl font-bold text-warm-white hover:text-bright-gold transition-all duration-300">
            Kenrick <span className="text-bright-gold">Vernon</span>
          </a>
          <div className="flex gap-8">
            {['Home', 'About', 'Books', 'Contact'].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-warm-white/50 hover:text-bright-gold transition-all duration-300 text-sm uppercase tracking-wider">{link}</a>
            ))}
          </div>
          <p className="text-warm-white/30 text-sm">&copy; {currentYear} Kenrick Vernon. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}