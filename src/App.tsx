import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { TechnicalSkills } from './components/TechnicalSkills';
import { Projects } from './components/Projects';
import { ExperienceEducation } from './components/ExperienceEducation';
import { AreasOfInterest } from './components/AreasOfInterest';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { NeonParticlesCanvas } from './components/InteractivePrimitives';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const pointerGlowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !pointerGlowRef.current) return;
      const x = e.clientX;
      const y = e.clientY;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (pointerGlowRef.current) {
          pointerGlowRef.current.style.transform = `translate3d(${x - 260}px, ${y - 260}px, 0)`;
          pointerGlowRef.current.style.opacity = '1';
        }
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#07090D] text-[#F5F7FA] selection:bg-[#39FF88]/25 selection:text-[#F5F7FA] relative overflow-x-hidden">
      {/* Real Animated Neon Background System */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden no-print" aria-hidden="true">
        {/* Animated Aurora Gradient Mesh */}
        <div
          className="absolute -inset-24 animate-aurora-wave"
          style={{
            background:
              'radial-gradient(ellipse 60% 45% at 18% 15%, rgba(57, 255, 136, 0.13) 0%, transparent 68%), radial-gradient(ellipse 55% 45% at 84% 22%, rgba(40, 123, 255, 0.16) 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 24% 68%, rgba(255, 49, 88, 0.11) 0%, transparent 72%), radial-gradient(ellipse 45% 40% at 78% 82%, rgba(249, 248, 113, 0.08) 0%, transparent 70%)',
          }}
        />

        {/* Subtle Neon-Illuminated Perspective Grid */}
        <div
          className="absolute inset-0 bg-cyber-grid opacity-60"
          style={{
            maskImage: 'radial-gradient(ellipse 90% 80% at 50% 30%, black 35%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 90% 80% at 50% 30%, black 35%, transparent 100%)',
          }}
        />

        {/* Moving Light Beams */}
        <div
          className="absolute top-[10%] left-[-20%] w-[140%] h-44 blur-3xl animate-beam-glide"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(57, 255, 136, 0.14) 35%, rgba(40, 123, 255, 0.16) 65%, transparent 100%)',
          }}
        />
        <div
          className="absolute bottom-[18%] left-[-15%] w-[130%] h-36 blur-3xl animate-beam-glide"
          style={{
            animationDelay: '-9s',
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255, 49, 88, 0.12) 40%, rgba(249, 248, 113, 0.10) 70%, transparent 100%)',
          }}
        />

        {/* Multiple Blurred Neon Light Orbs Around Different Sections */}
        {/* Hero: Aurora Green & Royal Neon Blue */}
        <div
          className="absolute -top-36 -left-32 w-[580px] h-[580px] rounded-full blur-[135px] animate-neon-drift"
          style={{ background: 'radial-gradient(circle, rgba(57, 255, 136, 0.22) 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-[6%] -right-40 w-[560px] h-[560px] rounded-full blur-[140px] animate-neon-drift-reverse"
          style={{ background: 'radial-gradient(circle, rgba(40, 123, 255, 0.22) 0%, transparent 70%)' }}
        />

        {/* Mid-Page: Crimson Red & Aurora Green */}
        <div
          className="absolute top-[46%] -left-44 w-[520px] h-[520px] rounded-full blur-[150px] animate-neon-drift-reverse"
          style={{ background: 'radial-gradient(circle, rgba(255, 49, 88, 0.16) 0%, rgba(40, 123, 255, 0.08) 50%, transparent 72%)' }}
        />

        {/* Lower-Page: Lemon Yellow, Aurora Green & Royal Blue */}
        <div
          className="absolute bottom-[-140px] right-[10%] w-[600px] h-[600px] rounded-full blur-[150px] animate-neon-drift"
          style={{ background: 'radial-gradient(circle, rgba(57, 255, 136, 0.16) 0%, rgba(249, 248, 113, 0.10) 45%, transparent 72%)' }}
        />

        {/* Cursor-Following Global Ambient Glow */}
        <div
          ref={pointerGlowRef}
          className="hidden lg:block fixed top-0 left-0 w-[520px] h-[520px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
          style={{
            background:
              'radial-gradient(circle, rgba(57, 255, 136, 0.10) 0%, rgba(40, 123, 255, 0.08) 40%, rgba(255, 49, 88, 0.04) 60%, transparent 75%)',
          }}
        />
      </div>

      {/* Floating Subtle Neon Particles */}
      <NeonParticlesCanvas />

      {/* Main Content Layer */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar onOpenResume={() => setResumeOpen(true)} />

        <main className="flex-1">
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <About />
          <TechnicalSkills />
          <Projects />
          <ExperienceEducation />
          <AreasOfInterest />
          <Contact onOpenResume={() => setResumeOpen(true)} />
        </main>

        <Footer />
      </div>

      {/* In-Browser Interactive Resume Viewer & Print Support */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
