import { useState } from 'react';
import { siteConfig } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden bg-deep-indigo">
      <div className="absolute top-0 left-0 w-80 h-80 bg-royal-purple/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-bright-gold/5 rounded-full blur-3xl"></div>
      
      {['✦', '✧', '◆'].map((symbol, i) => (
        <div key={i} className="absolute text-bright-gold/10 text-xl animate-etherealFloat"
          style={{ left: `${15 + i * 30}%`, top: `${20 + i * 20}%`, animationDelay: `${i * 1}s` }}>{symbol}</div>
      ))}
      
      <div className="relative w-full max-w-4xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 reveal">
          <span className="text-bright-gold text-sm uppercase tracking-[0.3em] font-semibold">Get in Touch</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-warm-white mt-4">Contact Kenrick</h2>
          <div className="flex items-center justify-center gap-3 mt-5">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-royal-purple/60"></span>
            <span className="w-2 h-2 bg-bright-gold rounded-full animate-pulseSoft"></span>
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-sunset-orange/60"></span>
          </div>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-2 space-y-4 reveal">
            <div className="bg-card-bg border border-bright-gold/10 rounded-2xl p-6 hover:border-sunset-orange/30 transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-royal-purple/20 rounded-full flex items-center justify-center text-xl">📧</div>
                <div>
                  <span className="text-text-muted text-xs uppercase tracking-wider">Email</span>
                  <a href={`mailto:${siteConfig.contactEmail}`} className="block text-text-dark hover:text-sunset-orange transition-colors text-sm">{siteConfig.contactEmail}</a>
                </div>
              </div>
            </div>
            <div className="bg-card-bg border border-bright-gold/10 rounded-2xl p-6 hover:border-sunset-orange/30 transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-bright-gold/20 rounded-full flex items-center justify-center text-xl">📞</div>
                <div>
                  <span className="text-text-muted text-xs uppercase tracking-wider">Phone</span>
                  <a href={`tel:${siteConfig.contactPhone}`} className="block text-text-dark hover:text-sunset-orange transition-colors text-sm">{siteConfig.contactPhone}</a>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 reveal" style={{ transitionDelay: '200ms' }}>
            <form onSubmit={handleSubmit} className="bg-card-bg border border-bright-gold/10 rounded-2xl p-8 shadow-xl space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-text-muted text-sm mb-1 uppercase tracking-wider text-xs">Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required
                    className="w-full px-4 py-3 bg-deep-indigo/20 border border-royal-purple/20 rounded-xl text-text-dark placeholder-text-muted/40 focus:outline-none focus:border-bright-gold/50 transition-all duration-300"
                    placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-text-muted text-sm mb-1 uppercase tracking-wider text-xs">Email</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required
                    className="w-full px-4 py-3 bg-deep-indigo/20 border border-royal-purple/20 rounded-xl text-text-dark placeholder-text-muted/40 focus:outline-none focus:border-bright-gold/50 transition-all duration-300"
                    placeholder="your@email.com" />
                </div>
              </div>
              <div>
                <label className="block text-text-muted text-sm mb-1 uppercase tracking-wider text-xs">Message</label>
                <textarea name="message" value={formData.message} onChange={handleChange} required rows="5"
                  className="w-full px-4 py-3 bg-deep-indigo/20 border border-royal-purple/20 rounded-xl text-text-dark placeholder-text-muted/40 focus:outline-none focus:border-bright-gold/50 transition-all duration-300 resize-none"
                  placeholder="Write your message..."></textarea>
              </div>
              <button type="submit" className="w-full sm:w-auto px-8 py-4 bg-sunset-orange text-white font-semibold rounded-full hover:bg-golden-amber transition-all duration-300 shadow-xl hover:shadow-sunset-orange/30 flex items-center justify-center gap-2 group">
                {submitted ? '✅ Message Sent!' : (
                  <>Send Message
                    <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}