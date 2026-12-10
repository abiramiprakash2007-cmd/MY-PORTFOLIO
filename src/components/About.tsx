import React from 'react';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { InteractiveCard, RevealSection } from './InteractivePrimitives';

export const About: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 relative" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <RevealSection className="max-w-3xl mb-12 sm:mb-16">
          <p className="text-xs font-mono text-[#39FF88] mb-2 tracking-wide">
            01 · Identity &amp; Story
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F7FA] tracking-tight neon-heading-glow">
            A Little About Me
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#A6ADBB] leading-relaxed">
            A blend of mathematical curiosity, hands-on computer vision prototyping, and disciplined engineering.
          </p>
        </RevealSection>

        {/* Glassmorphism Narrative & Profile Grid */}
        <RevealSection delayMs={90}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Main Narrative Card */}
            <InteractiveCard accent="green" className="lg:col-span-8 p-7 sm:p-10">
              <div className="space-y-5">
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#F5F7FA]">
                  Exploring the frontiers where code meets cognitive intelligence.
                </h3>
                
                <p className="text-sm sm:text-base text-[#A6ADBB] leading-relaxed">
                  I am a B.Tech Computer Science and Engineering student specializing in <strong className="text-[#F5F7FA]">Artificial Intelligence and Machine Learning</strong> at <strong className="text-[#F5F7FA]">REVA University</strong> in Bengaluru. My passion lies in understanding how computational models transform sensory data into structured, meaningful perception.
                </p>

                <p className="text-sm sm:text-base text-[#A6ADBB] leading-relaxed">
                  Rather than treating AI as a theoretical black box, I prototype with real-world inputs: extracting 21 skeletal hand coordinates with <span className="text-[#39FF88] font-medium">Google MediaPipe</span> for sign language recognition in <span className="text-[#F5F7FA] font-medium">SignIQ</span>, and engineering text detection pipelines with <span className="text-[#287BFF] font-semibold">PaddleOCR</span> to audit mandatory consumer disclosures for the <span className="text-[#F5F7FA] font-medium">Smart India Hackathon 2026</span>.
                </p>

                <p className="text-sm sm:text-base text-[#A6ADBB] leading-relaxed">
                  My ultimate career aspiration is to evolve into an <strong className="text-[#F5F7FA]">AI Engineer</strong> who architects transparent, scalable, and human-centric software—solving tangible friction in accessibility, regulatory compliance, and community safety.
                </p>
              </div>

              {/* 3 Pillars separated by hairline border and whitespace */}
              <div className="pt-7 mt-7 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <span className="text-xs font-mono text-[#287BFF] block mb-1 font-semibold">01 / Rigor</span>
                  <span className="text-sm font-semibold text-[#F5F7FA] block">Mathematical Basis</span>
                  <span className="text-xs text-[#A6ADBB]">Linear algebra &amp; probability</span>
                </div>
                <div>
                  <span className="text-xs font-mono text-[#39FF88] block mb-1 font-semibold">02 / Vision</span>
                  <span className="text-sm font-semibold text-[#F5F7FA] block">Applied Computer Vision</span>
                  <span className="text-xs text-[#A6ADBB]">MediaPipe, OCR &amp; OpenCV</span>
                </div>
                <div>
                  <span className="text-xs font-mono text-[#FF3158] block mb-1 font-semibold">03 / Purpose</span>
                  <span className="text-sm font-semibold text-[#F5F7FA] block">Human Impact</span>
                  <span className="text-xs text-[#A6ADBB]">Assistive &amp; civic solutions</span>
                </div>
              </div>
            </InteractiveCard>

            {/* Right Column: Personal Profile Card + Guiding Principle */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-6">
              
              {/* Personal Profile Card */}
              <InteractiveCard accent="blue" className="p-6 sm:p-7 flex-1">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
                    <span className="text-xs font-mono text-[#287BFF] font-semibold">
                      Profile Overview
                    </span>
                    <span className="text-[11px] font-mono text-[#39FF88]">Verified Student</span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <span className="text-xs text-[#A6ADBB] block font-mono">Full Name</span>
                      <span className="text-lg font-bold text-[#F5F7FA]">ABIRAMI PRAKASH</span>
                    </div>

                    <div>
                      <span className="text-xs text-[#A6ADBB] block font-mono">Discipline</span>
                      <span className="text-sm font-semibold text-[#287BFF]">B.Tech CSE (AI &amp; ML)</span>
                    </div>

                    <div>
                      <span className="text-xs text-[#A6ADBB] block font-mono">Institution</span>
                      <span className="text-sm font-medium text-[#F5F7FA]">REVA University</span>
                      <span className="text-xs text-[#A6ADBB] flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-[#39FF88]" /> Bengaluru, India
                      </span>
                    </div>

                    <div>
                      <span className="text-xs text-[#A6ADBB] block font-mono">Availability</span>
                      <span className="text-xs font-mono text-[#39FF88] font-semibold inline-block mt-0.5">
                        Open to Summer 2026 Internships
                      </span>
                    </div>
                  </div>
                </div>

                {/* Social Channels */}
                <div className="pt-6 border-t border-white/10 mt-6 space-y-2.5">
                  <span className="text-xs font-mono text-[#A6ADBB] block">Connect:</span>
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-[#07090D]/80 hover:bg-[#287BFF]/20 border border-white/10 hover:border-[#287BFF] text-[#F5F7FA] text-xs font-medium transition-all flex items-center justify-between group"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#287BFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>

                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-[#07090D]/80 hover:bg-[#39FF88]/20 border border-white/10 hover:border-[#39FF88] text-[#F5F7FA] text-xs font-medium transition-all flex items-center justify-between group"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#39FF88] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>
                </div>
              </InteractiveCard>

              {/* Guiding Principle Card with Animated Neon Border */}
              <div className="neon-border-animated neon-light-sweep p-6 rounded-3xl bg-gradient-to-br from-[#0E131D] via-[#091218] to-[#07090D] text-[#F5F7FA] flex flex-col justify-between shadow-[0_14px_38px_rgba(0,0,0,0.8),0_0_26px_rgba(249,248,113,0.12)]">
                <div>
                  <span className="text-xs font-mono text-[#F9F871] block mb-2 font-semibold">
                    Guiding Principle
                  </span>
                  <p className="font-editorial text-xl font-bold leading-snug text-[#F5F7FA]">
                    &ldquo;Learning with purpose. Building with curiosity.&rdquo;
                  </p>
                </div>
                <span className="text-xs font-mono text-[#A6ADBB] pt-4 mt-4 border-t border-white/15">
                  — ABIRAMI PRAKASH · REVA University
                </span>
              </div>

            </div>

          </div>
        </RevealSection>

      </div>
    </section>
  );
};
