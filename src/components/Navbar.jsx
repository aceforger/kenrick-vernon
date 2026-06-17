import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const sections = ['hero', 'about', 'books', 'contact'];
      const scrollPosition = window.scrollY + 200;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Books', href: '#books' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-deep-indigo/95 backdrop-blur-xl shadow-2xl shadow-black/30 border-b border-royal-purple/20' : 'bg-transparent'
      }`}>
        <div className={`h-0.5 bg-gradient-to-r from-royal-purple via-bright-gold to-sunset-orange transition-all duration-500 ${isScrolled ? 'opacity-100' : 'opacity-0'}`}></div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <a href="#hero" className="relative group" onClick={() => setIsOpen(false)}>
              <span className="font-display text-xl md:text-2xl font-bold">
                <span className="text-warm-white group-hover:text-bright-gold transition-colors duration-300">Kenrick </span>
                <span className="text-bright-gold relative">Vernon</span>
              </span>
            </a>
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href}
                  className={`relative px-4 py-2.5 text-sm uppercase tracking-[0.12em] font-medium transition-all duration-300 ${
                    activeSection === link.href.slice(1) ? 'text-bright-gold' : 'text-warm-white/70 hover:text-warm-white'
                  }`}>
                  {activeSection === link.href.slice(1) && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-bright-gold rounded-full"></span>}
                  <span>{link.name}</span>
                  <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 transition-all duration-300 rounded-full ${activeSection === link.href.slice(1) ? 'w-3/4 bg-bright-gold' : 'w-0 bg-bright-gold/50 group-hover:w-1/2'}`}></span>
                </a>
              ))}
              <a href="#contact" className="ml-4 px-6 py-2.5 bg-sunset-orange text-white rounded-full hover:bg-golden-amber transition-all duration-300 text-sm uppercase tracking-wider font-semibold shadow-lg hover:shadow-sunset-orange/30 transform hover:-translate-y-0.5">
                Get in Touch
              </a>
            </div>
            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden relative w-10 h-10 flex items-center justify-center focus:outline-none" aria-label="Toggle menu">
              <div className="relative w-6 h-5">
                <span className={`absolute left-0 w-full h-0.5 bg-warm-white rounded-full transition-all duration-300 ${isOpen ? 'top-2 rotate-45 bg-bright-gold' : 'top-0'}`}></span>
                <span className={`absolute left-0 w-full h-0.5 bg-warm-white rounded-full transition-all duration-300 ${isOpen ? 'opacity-0' : 'top-2'}`}></span>
                <span className={`absolute left-0 w-full h-0.5 bg-warm-white rounded-full transition-all duration-300 ${isOpen ? 'top-2 -rotate-45 bg-bright-gold' : 'top-4'}`}></span>
              </div>
            </button>
          </div>
          <div className={`md:hidden overflow-hidden transition-all duration-500 ${isOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
            <div className="border-t border-royal-purple/20 pt-4 space-y-1">
              {navLinks.map((link, index) => (
                <a key={link.name} href={link.href} onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3.5 rounded-xl transition-all duration-300 ${activeSection === link.href.slice(1) ? 'bg-bright-gold/10 text-bright-gold' : 'text-warm-white/60 hover:bg-royal-purple/20 hover:text-warm-white'}`}
                  style={{ transitionDelay: `${index * 50}ms` }}>
                  <span className="text-sm uppercase tracking-[0.12em] font-medium">{link.name}</span>
                </a>
              ))}
              <a href="#contact" onClick={() => setIsOpen(false)} className="flex items-center justify-center gap-2 mt-3 mx-4 px-6 py-3.5 bg-sunset-orange text-white rounded-full hover:bg-golden-amber transition-all duration-300 text-sm uppercase tracking-wider font-semibold">
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </nav>
      {isOpen && <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden animate-fadeIn" onClick={() => setIsOpen(false)}></div>}
    </>
  );
}