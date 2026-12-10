import React, { useState, useRef, useEffect } from 'react';
import { ArrowDown, FileText, Github, Linkedin, Camera, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { triggerButtonRipple } from './InteractivePrimitives';

interface HeroProps {
  onOpenResume: () => void;
}

const ROLE_TITLES = [
  'AI/ML Engineer',
  'Software Developer',
  'Computer Vision Builder',
];

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [customPhoto, setCustomPhoto] = useState<string | null>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [fadeRole, setFadeRole] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const interval = setInterval(() => {
      setFadeRole(false);
      setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % ROLE_TITLES.length);
        setFadeRole(true);
      }, 240);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setCustomPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const scrollToProjects = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerButtonRipple(e);
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenResume = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerButtonRipple(e);
    onOpenResume();
  };

  return (
    <section className="relative pt-10 pb-16 lg:pt-16 lg:pb-24 overflow-hidden" id="home">
      {/* Section-Specific Neon Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-4 left-[6%] w-[440px] h-[440px] rounded-full blur-[135px] opacity-65"
          style={{ background: 'radial-gradient(circle, rgba(57, 255, 136, 0.22) 0%, transparent 72%)' }}
        />
        <div
          className="absolute bottom-6 right-[8%] w-[420px] h-[420px] rounded-full blur-[135px] opacity-65"
          style={{ background: 'radial-gradient(circle, rgba(40, 123, 255, 0.24) 0%, transparent 72%)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Split Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Column: Animated Typographic Introduction */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-7">
            
            <div className="space-y-5">
              {/* Clean Unboxed Kicker Metadata */}
              <div
                className="animate-hero-in flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#A6ADBB]"
                style={{ animationDelay: '40ms' }}
              >
                <span className="text-[#39FF88] font-bold">ABIRAMI PRAKASH</span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span>B.Tech CSE (AI & ML)</span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span className="text-[#F9F871]">Portfolio 2026</span>
              </div>

              {/* Large Glowing Name + Gradient Headline */}
              <div className="space-y-3 animate-hero-in" style={{ animationDelay: '120ms' }}>
                <p className="font-editorial text-xl sm:text-3xl font-extrabold tracking-tight text-neon-gradient neon-text-green inline-block">
                  Hi, I&apos;m {personalInfo.name}.
                </p>

                <h1 className="font-editorial text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#F5F7FA] leading-[1.1] neon-heading-glow">
                  Building Intelligent Solutions &amp; Exploring the Future of{' '}
                  <span className="text-neon-gradient">AI</span>
                </h1>
              </div>

              {/* Animated Role Text Displaying AI/ML Engineer and Software Developer */}
              <div className="space-y-1.5 animate-hero-in" style={{ animationDelay: '200ms' }}>
                <div className="flex flex-wrap items-center gap-2.5 text-base sm:text-xl font-semibold">
                  <span className="text-[#A6ADBB]">Aspiring</span>
                  <span
                    className={`text-[#39FF88] neon-text-green transition-all duration-300 ${
                      fadeRole ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1'
                    }`}
                  >
                    {ROLE_TITLES[roleIndex]}
                  </span>
                  <span aria-hidden="true" className="text-white/25">|</span>
                  <span className="text-[#287BFF] neon-text-blue text-sm sm:text-base font-medium">
                    AI/ML Engineer &amp; Software Developer
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-mono text-[#A6ADBB] tracking-wide">
                  REVA University · Bengaluru, Karnataka, India
                </p>
              </div>

              {/* Short Professional Introduction */}
              <p
                className="animate-hero-in text-base sm:text-[17px] text-[#A6ADBB] leading-relaxed max-w-xl"
                style={{ animationDelay: '280ms' }}
              >
                I specialize in engineering intelligent systems at the intersection of computer vision, deep learning pipelines, and algorithmic problem-solving. Translating mathematical rigor into practical, human-centric software.
              </p>
            </div>

            {/* Glowing CTA Buttons & Social Icons */}
            <div
              className="animate-hero-in pt-2 flex flex-col sm:flex-row sm:items-center gap-4"
              style={{ animationDelay: '360ms' }}
            >
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  onClick={scrollToProjects}
                  className="btn-neon-primary px-7 py-3.5 text-sm cursor-pointer flex items-center gap-2 group whitespace-nowrap shrink-0"
                >
                  <span>Explore My Work</span>
                  <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                </button>

                <button
                  onClick={handleOpenResume}
                  className="neon-border-animated neon-light-sweep bg-[#0D1118]/90 hover:bg-[#131924] text-[#F5F7FA] px-6 py-3.5 rounded-full text-sm font-semibold cursor-pointer flex items-center gap-2 transition-all duration-200 hover:shadow-[0_0_26px_rgba(40,123,255,0.45)] whitespace-nowrap shrink-0"
                >
                  <FileText className="w-4 h-4 text-[#F9F871]" />
                  <span>Download Resume</span>
                </button>
              </div>

              {/* Interactive Social Links */}
              <div className="flex items-center gap-2.5 pt-1 sm:pt-0 sm:ml-1">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-full bg-[#0D1118]/90 hover:bg-[#287BFF]/20 border border-[#287BFF]/35 hover:border-[#287BFF] text-[#A6ADBB] hover:text-[#F5F7FA] hover:shadow-[0_0_20px_rgba(40,123,255,0.5)] transition-all"
                  title="LinkedIn Profile"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-full bg-[#0D1118]/90 hover:bg-[#39FF88]/20 border border-[#39FF88]/35 hover:border-[#39FF88] text-[#A6ADBB] hover:text-[#39FF88] hover:shadow-[0_0_20px_rgba(57,255,136,0.45)] transition-all"
                  title="GitHub Profile"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Floating Neon Showcase Frame */}
          <div className="lg:col-span-5 flex flex-col justify-center animate-hero-in" style={{ animationDelay: '220ms' }}>
            <div className="neon-border-animated neon-light-sweep relative w-full h-[430px] sm:h-[490px] rounded-3xl overflow-hidden bg-[#0B0F16]/90 backdrop-blur-xl shadow-[0_24px_64px_-12px_rgba(0,0,0,0.9),0_0_42px_-10px_rgba(57,255,136,0.24),0_0_32px_-12px_rgba(40,123,255,0.28)] group">
              
              {/* Multi-Color Neon Radial Backdrop */}
              <div
                className="absolute inset-0 opacity-85"
                style={{
                  background:
                    'radial-gradient(circle at 26% 22%, rgba(57, 255, 136, 0.24) 0%, rgba(40, 123, 255, 0.20) 36%, rgba(255, 49, 88, 0.14) 68%, #07090D 100%)',
                }}
              />

              {/* Floating Neon Orbital Geometry */}
              <svg
                className="absolute inset-0 w-full h-full opacity-75 pointer-events-none"
                viewBox="0 0 400 500"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M-50 280 C 60 190, 160 350, 260 230 C 340 130, 430 270, 500 220 L 500 500 L -50 500 Z"
                  fill="url(#heroNeonWave)"
                />
                <circle cx="200" cy="215" r="154" stroke="#287BFF" strokeWidth="1.2" strokeDasharray="5 7" opacity="0.55" />
                <circle cx="200" cy="215" r="120" stroke="#39FF88" strokeWidth="1.2" opacity="0.5" />
                <circle cx="200" cy="215" r="176" stroke="#FF3158" strokeWidth="0.8" strokeDasharray="2 9" opacity="0.4" />
                {/* Orbital Accent Nodes */}
                <circle cx="318" cy="116" r="4" fill="#FF3158" />
                <circle cx="84" cy="306" r="3.5" fill="#39FF88" />
                <circle cx="326" cy="285" r="3.5" fill="#F9F871" />
                <circle cx="96" cy="128" r="3" fill="#287BFF" />
                <defs>
                  <linearGradient id="heroNeonWave" x1="0" y1="140" x2="400" y2="500" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#39FF88" stopOpacity="0.18" />
                    <stop offset="0.5" stopColor="#287BFF" stopOpacity="0.14" />
                    <stop offset="1" stopColor="#07090D" stopOpacity="0.96" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Foreground Content */}
              <div className="relative z-10 w-full h-full p-6 sm:p-8 flex flex-col justify-between">
                
                {/* Top Header Strip */}
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#F5F7FA] tracking-wider">
                    AI · Computer Vision
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#07090D]/80 border border-[#F9F871]/55 flex items-center justify-center text-[#F9F871] shadow-[0_0_14px_rgba(249,248,113,0.3)]">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Central Portrait / Floating Monogram */}
                <div className="my-auto flex flex-col items-center text-center">
                  {customPhoto ? (
                    <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-2 border-[#39FF88]/80 shadow-[0_0_38px_rgba(57,255,136,0.38),0_0_24px_rgba(40,123,255,0.3)]">
                      <img src={customPhoto} alt="ABIRAMI PRAKASH" className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="w-48 h-48 sm:w-52 sm:h-52 rounded-full bg-[#07090D]/85 backdrop-blur-xl border border-[#39FF88]/55 flex flex-col items-center justify-center shadow-[0_0_48px_rgba(57,255,136,0.28),0_0_26px_rgba(40,123,255,0.25),inset_0_0_22px_rgba(255,49,88,0.12)] relative group-hover:scale-105 transition-transform duration-500 animate-float px-4">
                      <span className="font-editorial text-5xl sm:text-6xl font-extrabold text-neon-gradient neon-text-green">
                        A
                      </span>
                      <span className="text-[11px] sm:text-xs font-semibold text-[#F5F7FA] tracking-wider uppercase mt-1.5">
                        ABIRAMI PRAKASH
                      </span>
                      <span className="text-[10px] font-mono text-[#A6ADBB] mt-0.5">
                        REVA University
                      </span>
                    </div>
                  )}

                  <div className="mt-5">
                    <p className="font-editorial text-base sm:text-lg text-[#F5F7FA] font-semibold">
                      &ldquo;Learning with purpose. Building with curiosity.&rdquo;
                    </p>
                  </div>
                </div>

                {/* Bottom Upload Bar */}
                <div className="pt-3 border-t border-white/15 flex items-center justify-between text-xs font-mono text-[#A6ADBB]">
                  <span className="text-[11px]">Portrait Area</span>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#07090D]/85 hover:bg-[#39FF88]/15 border border-[#39FF88]/40 hover:border-[#39FF88] text-[11px] text-[#F5F7FA] transition-all cursor-pointer"
                  >
                    <Camera className="w-3 h-3 text-[#39FF88]" />
                    <span>Upload Photo</span>
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </div>

              </div>

            </div>
          </div>

        </div>

        {/* Full-Width Proof Metrics Row Below Split */}
        <div
          className="animate-hero-in mt-10 pt-7 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6"
          style={{ animationDelay: '440ms' }}
        >
          <div className="flex items-baseline justify-between sm:block p-4 rounded-2xl bg-[#0D1118]/75 border border-[#39FF88]/25 shadow-[0_0_24px_-8px_rgba(57,255,136,0.2)]">
            <span className="font-editorial text-2xl sm:text-3xl text-[#F5F7FA] font-bold tabular-nums block">
              20<span className="text-[#39FF88] neon-text-green">/26</span>
            </span>
            <span className="text-xs font-mono text-[#A6ADBB] block mt-1">
              SignIQ ASL Gestures Recognized
            </span>
          </div>

          <div className="flex items-baseline justify-between sm:block p-4 rounded-2xl bg-[#0D1118]/75 border border-[#287BFF]/25 shadow-[0_0_24px_-8px_rgba(40,123,255,0.2)]">
            <span className="font-editorial text-2xl sm:text-3xl text-[#F5F7FA] font-bold tabular-nums block">
              SIH <span className="text-[#287BFF] neon-text-blue">&apos;26</span>
            </span>
            <span className="text-xs font-mono text-[#A6ADBB] block mt-1">
              OCR Statutory Compliance Initiative
            </span>
          </div>

          <div className="flex items-baseline justify-between sm:block p-4 rounded-2xl bg-[#0D1118]/75 border border-[#F9F871]/25 shadow-[0_0_24px_-8px_rgba(249,248,113,0.16)]">
            <span className="font-editorial text-2xl sm:text-3xl text-[#F9F871] font-bold neon-text-yellow block">
              Open
            </span>
            <span className="text-xs font-mono text-[#A6ADBB] block mt-1">
              Summer 2026 AI/ML Internships
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
