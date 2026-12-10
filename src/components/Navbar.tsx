import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, FileText } from 'lucide-react';
import { triggerButtonRipple } from './InteractivePrimitives';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    let rafId = 0;
    const updateOnScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      setScrollProgress(ratio);

      const sections = navLinks.map((link) => document.getElementById(link.id));
      const scrollPosition = y + 220;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToProjects = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerButtonRipple(e);
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`sticky top-0 left-0 right-0 z-40 transition-all duration-300 no-print ${
        isScrolled
          ? 'bg-[#07090D]/85 backdrop-blur-xl border-b border-[#39FF88]/25 shadow-[0_8px_32px_rgba(0,0,0,0.8),0_0_24px_rgba(40,123,255,0.14)]'
          : 'bg-[#07090D]/60 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3 sm:gap-6 lg:gap-8">
        
        {/* Zone 1: Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="text-xs sm:text-sm lg:text-base font-extrabold tracking-[0.12em] sm:tracking-[0.16em] uppercase text-[#F5F7FA] hover:text-[#39FF88] transition-colors whitespace-nowrap shrink-0 neon-text-green"
        >
          ABIRAMI PRAKASH
        </a>

        {/* Zone 2: Clean Single-Line Nav Links with Animated Neon Underline */}
        <div className="hidden md:flex items-center gap-5 lg:gap-7 text-xs lg:text-sm font-medium text-[#A6ADBB]">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 group ${
                  isActive ? 'text-[#F5F7FA] font-semibold neon-text-blue' : 'hover:text-[#F5F7FA]'
                }`}
              >
                <span>{link.name}</span>
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-[#39FF88] via-[#287BFF] to-[#F9F871] shadow-[0_0_12px_rgba(57,255,136,0.7)] transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </div>

        {/* Zone 3: Actions + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            onClick={onOpenResume}
            className="btn-neon-secondary hidden sm:inline-flex items-center gap-1.5 px-3.5 lg:px-4 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            title="View Resume"
          >
            <FileText className="w-3.5 h-3.5 text-[#287BFF]" />
            <span>Resume</span>
          </button>

          <button
            onClick={scrollToProjects}
            className="btn-neon-primary px-3.5 sm:px-5 py-2 text-[11px] sm:text-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            View My Work
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-[#A6ADBB] hover:text-[#F5F7FA] bg-[#0E131B] border border-[#287BFF]/35 hover:border-[#39FF88]/55 cursor-pointer transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Scroll Progress Indicator */}
      <div className="h-[2px] w-full bg-white/5 overflow-hidden">
        <div
          className="h-full origin-left bg-gradient-to-r from-[#39FF88] via-[#287BFF] via-[#FF3158] to-[#F9F871] shadow-[0_0_10px_rgba(57,255,136,0.8)]"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#07090D]/95 backdrop-blur-xl border-b border-[#39FF88]/25 px-5 pt-3 pb-6 shadow-[0_20px_48px_rgba(0,0,0,0.9)]">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-[#39FF88]/10 text-[#F5F7FA] border border-[#39FF88]/40'
                      : 'text-[#A6ADBB] hover:text-[#F5F7FA] hover:bg-white/5'
                  }`}
                >
                  <span>{link.name}</span>
                  <ArrowRight className={`w-4 h-4 ${isActive ? 'text-[#39FF88]' : 'text-[#287BFF]'}`} />
                </a>
              );
            })}
            <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="btn-neon-secondary w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[#287BFF]" />
                <span>View Resume</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
