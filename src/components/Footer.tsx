import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { triggerButtonRipple } from './InteractivePrimitives';

export const Footer: React.FC = () => {
  const scrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerButtonRipple(e);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-[#07090D]/95 backdrop-blur-xl py-12 sm:py-14 no-print">
      {/* Top Neon Accent Hairline */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#39FF88]/55 via-[#287BFF]/55 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          
          {/* Brand & Left Credit */}
          <div className="space-y-1 text-center sm:text-left">
            <p className="text-sm font-medium text-[#F5F7FA]">
              Designed &amp; Built by <span className="text-[#39FF88] font-bold neon-text-green">ABIRAMI PRAKASH</span>.
            </p>
            <p className="text-xs font-mono text-[#A6ADBB]">
              Aspiring AI/ML Engineer &amp; Software Developer · REVA University
            </p>
          </div>

          {/* Social Icons & Glowing Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2.5 rounded-full bg-[#0D1118] border border-white/10 hover:border-[#FF3158] text-[#A6ADBB] hover:text-[#FF3158] hover:shadow-[0_0_16px_rgba(255,49,88,0.4)] transition-all"
              title="Email"
              aria-label="Email ABIRAMI PRAKASH"
            >
              <Mail className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full bg-[#0D1118] border border-white/10 hover:border-[#39FF88] text-[#A6ADBB] hover:text-[#39FF88] hover:shadow-[0_0_16px_rgba(57,255,136,0.4)] transition-all"
              title="GitHub"
              aria-label="ABIRAMI PRAKASH GitHub"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full bg-[#0D1118] border border-white/10 hover:border-[#287BFF] text-[#A6ADBB] hover:text-[#287BFF] hover:shadow-[0_0_16px_rgba(40,123,255,0.4)] transition-all"
              title="LinkedIn"
              aria-label="ABIRAMI PRAKASH LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="relative overflow-hidden inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#39FF88]/15 hover:bg-[#39FF88] border border-[#39FF88]/50 text-[#39FF88] hover:text-[#07090D] text-xs font-bold hover:shadow-[0_0_22px_rgba(57,255,136,0.6)] transition-all cursor-pointer ml-2"
              title="Back to Top"
              aria-label="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Top</span>
            </button>
          </div>

        </div>

        {/* Small motto line */}
        <div className="pt-6 mt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#A6ADBB] gap-2">
          <span className="text-[#F9F871]">{personalInfo.portfolioMotto}</span>
          <span>Bengaluru, Karnataka, India</span>
        </div>
      </div>
    </footer>
  );
};
