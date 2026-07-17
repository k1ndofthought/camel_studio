import React from 'react';
import { ArrowUp, Instagram, Linkedin, Github } from 'lucide-react';
import { Language, TranslationSchema } from '../translations';

interface FooterProps {
  t: TranslationSchema;
}

export default function Footer({ t }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FFFBF0] border-t-4 border-ink py-12 md:py-16 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-stretch justify-between gap-10">
        {/* Left side brand details */}
        <div className="flex flex-col justify-between max-w-sm">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-3xl">🐫</span>
              <span className="font-display font-black text-xl uppercase tracking-tight text-ink">
                Camel Studio
              </span>
            </div>
            <p className="text-xs text-ink/75 leading-relaxed font-semibold">
              {t.footer.brandDesc}
            </p>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <a 
              href="https://www.instagram.com/k1ndofthought/?hl=en" 
              target="_blank" 
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-white border-2 border-ink flex items-center justify-center hover:bg-[#FF6B35] hover:text-white hover:-translate-y-0.5 active:translate-y-0 transition-all text-ink shadow-[2px_2px_0px_#1D1D1D]"
              aria-label="Instagram Profile"
            >
              <Instagram className="w-4 h-4 stroke-[2.5]" />
            </a>
            <a 
              href="https://www.linkedin.com/in/k1ndofthought/" 
              target="_blank" 
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-white border-2 border-ink flex items-center justify-center hover:bg-[#FF6B35] hover:text-white hover:-translate-y-0.5 active:translate-y-0 transition-all text-ink shadow-[2px_2px_0px_#1D1D1D]"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4 stroke-[2.5]" />
            </a>
            <a 
              href="https://github.com/k1ndofthought" 
              target="_blank" 
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-white border-2 border-ink flex items-center justify-center hover:bg-[#FF6B35] hover:text-white hover:-translate-y-0.5 active:translate-y-0 transition-all text-ink shadow-[2px_2px_0px_#1D1D1D]"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4 stroke-[2.5]" />
            </a>
          </div>
        </div>

        {/* Middle quicklinks */}
        <div className="grid grid-cols-2 gap-8 md:gap-16">
          <div>
            <h5 className="font-display font-black text-xs uppercase tracking-widest text-ink/40 mb-4">
              {t.footer.exploreTitle}
            </h5>
            <ul className="space-y-2.5 text-xs font-bold text-ink/70">
              <li>
                <a href="#services" className="hover:text-stamp transition-colors">
                  {t.footer.ourCapabilities}
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-stamp transition-colors">
                  {t.footer.successCases}
                </a>
              </li>
              <li>
                <a href="#simulator" className="hover:text-stamp transition-colors">
                  {t.footer.interactiveDemo}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-stamp transition-colors">
                  {t.footer.customProposal}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-display font-black text-xs uppercase tracking-widest text-ink/40 mb-4">
              {t.footer.ourVisionTitle}
            </h5>
            <ul className="space-y-2.5 text-xs text-ink/70 font-bold">
              {t.footer.visionList.map((vision, idx) => (
                <li key={idx}>{vision}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right side stamp/top-trigger */}
        <div className="flex flex-col items-end justify-between">
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-[#FFD166] border-2 border-ink flex items-center justify-center hover:bg-stamp hover:text-white hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer shadow-[3px_3px_0px_#1D1D1D]"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-4 h-4 stroke-[3]" />
          </button>

          <div className="text-right mt-6 md:mt-0 leading-none">
            <span className="font-mono text-[9px] uppercase tracking-wider text-ink/50 font-black block">
              {t.footer.handcrafted}
            </span>
            <span className="font-mono text-[8px] uppercase tracking-wider text-stamp/80 font-black mt-1.5 block">
              {t.footer.status}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto border-t-2 border-ink/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-ink/50 font-mono font-bold">
        <p>&copy; {new Date().getFullYear()} {t.footer.rights}</p>
        <p className="mt-2 sm:mt-0">{t.footer.builtFor}</p>
      </div>
    </footer>
  );
}
