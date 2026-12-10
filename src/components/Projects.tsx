import React, { useState } from 'react';
import { ArrowUpRight, Github, ExternalLink, Eye, Shield, FileCheck, Radio, BookOpen, Star } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { Project } from '../types/portfolio';
import { ProjectDetailModal } from './ProjectDetailModal';
import { InteractiveCard, RevealSection, triggerButtonRipple } from './InteractivePrimitives';

export const Projects: React.FC = () => {
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const renderProjectVisual = (id: string, isLarge: boolean = false) => {
    switch (id) {
      case 'signiq':
        return (
          <div className={`w-full ${isLarge ? 'h-64 sm:h-72' : 'h-48'} rounded-2xl bg-gradient-to-br from-[#07090D] via-[#0A1614] to-[#0B1424] p-5 flex flex-col justify-between relative overflow-hidden border border-[#39FF88]/30 shadow-[inset_0_0_32px_rgba(57,255,136,0.12)]`}>
            <div className="absolute inset-0 opacity-60 pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 300 180" fill="none">
                <path d="M60 140 L100 80 L130 50 L160 40 L190 55 L220 85 L240 130" stroke="#39FF88" strokeWidth="2.5" strokeDasharray="4 4" />
                <circle cx="100" cy="80" r="5" fill="#39FF88" />
                <circle cx="130" cy="50" r="5" fill="#287BFF" />
                <circle cx="160" cy="40" r="6" fill="#F9F871" />
                <circle cx="190" cy="55" r="5" fill="#287BFF" />
                <circle cx="220" cy="85" r="5" fill="#39FF88" />
                <line x1="160" y1="40" x2="160" y2="150" stroke="#287BFF" strokeWidth="1.5" opacity="0.6" />
              </svg>
            </div>
            
            <div className="flex items-center justify-between z-10 gap-2 text-xs font-mono">
              <span className="text-[#F5F7FA] flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-[#39FF88]" />
                <span>MediaPipe Hands Prototype</span>
              </span>
              <span className="text-[#39FF88] font-bold">20 / 26 ASL Letters</span>
            </div>

            <div className="z-10 flex items-end justify-between gap-2">
              <div>
                <span className="text-[11px] font-mono text-[#A6ADBB] block">
                  Classified Output
                </span>
                <span className="font-editorial text-2xl sm:text-3xl text-[#F5F7FA] font-bold">
                  Letter &apos;A&apos; · <span className="text-[#39FF88] neon-text-green">98.4%</span> Confidence
                </span>
              </div>
              <span className="text-xs font-mono text-[#287BFF]">Live 30 FPS Stream</span>
            </div>
          </div>
        );

      case 'legal-metrology':
        return (
          <div className="w-full h-48 rounded-2xl bg-gradient-to-br from-[#07090D] via-[#0B1426] to-[#07090D] p-5 flex flex-col justify-between relative overflow-hidden border border-[#287BFF]/35 shadow-[inset_0_0_24px_rgba(40,123,255,0.12)]">
            <div className="flex items-center justify-between text-xs font-mono z-10">
              <span className="text-[#F5F7FA] flex items-center gap-1.5">
                <FileCheck className="w-3.5 h-3.5 text-[#287BFF]" />
                <span>Smart India Hackathon 2026</span>
              </span>
              <span className="text-[#287BFF] font-semibold">PaddleOCR</span>
            </div>
            
            <div className="grid grid-cols-2 gap-2 my-auto z-10">
              <div className="p-2 rounded-xl bg-[#07090D]/90 border border-white/10 text-[11px] font-mono flex items-center justify-between">
                <span className="text-[#A6ADBB]">MRP</span>
                <span className="text-[#39FF88] font-bold">✓ FOUND</span>
              </div>
              <div className="p-2 rounded-xl bg-[#07090D]/90 border border-white/10 text-[11px] font-mono flex items-center justify-between">
                <span className="text-[#A6ADBB]">Mfg Date</span>
                <span className="text-[#39FF88] font-bold">✓ VALID</span>
              </div>
              <div className="p-2 rounded-xl bg-[#07090D]/90 border border-white/10 text-[11px] font-mono flex items-center justify-between">
                <span className="text-[#A6ADBB]">Net Qty</span>
                <span className="text-[#F9F871] font-bold">✓ EXTRACTED</span>
              </div>
              <div className="p-2 rounded-xl bg-[#07090D]/90 border border-white/10 text-[11px] font-mono flex items-center justify-between">
                <span className="text-[#A6ADBB]">Origin</span>
                <span className="text-[#287BFF] font-bold">✓ VERIFIED</span>
              </div>
            </div>

            <div className="text-[11px] font-mono text-[#A6ADBB] z-10">
              Automated Statutory Label Verification Engine
            </div>
          </div>
        );

      case 'netsentinel':
        return (
          <div className="w-full h-48 rounded-2xl bg-gradient-to-br from-[#07090D] via-[#0B1220] to-[#140B12] p-5 flex flex-col justify-between relative overflow-hidden border border-[#FF3158]/30 shadow-[inset_0_0_24px_rgba(255,49,88,0.1)]">
            <div className="flex items-center justify-between text-xs font-mono z-10">
              <span className="text-[#F5F7FA] flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-[#FF3158]" />
                <span>NetSentinel Intrusion Telemetry</span>
              </span>
              <span className="text-[#287BFF]">Flow Classifier</span>
            </div>

            <div className="flex items-center justify-around my-auto z-10 text-center">
              <div>
                <span className="text-[10px] font-mono text-[#A6ADBB] block">Flow Latency</span>
                <span className="font-mono text-sm font-bold text-[#F5F7FA] tabular-nums">41.2 ms</span>
              </div>
              <div className="h-8 w-[1px] bg-white/10" />
              <div>
                <span className="text-[10px] font-mono text-[#A6ADBB] block">Byte Ratio</span>
                <span className="font-mono text-sm font-bold text-[#287BFF] tabular-nums">1,420 B/Pkt</span>
              </div>
              <div className="h-8 w-[1px] bg-white/10" />
              <div>
                <span className="text-[10px] font-mono text-[#A6ADBB] block">Threat State</span>
                <span className="font-mono text-sm font-bold text-[#39FF88]">Normal</span>
              </div>
            </div>

            <div className="text-[11px] font-mono text-[#A6ADBB] z-10">
              Pandas &amp; Seaborn Anomaly Correlation Pipeline
            </div>
          </div>
        );

      case 'women-safety':
        return (
          <div className="w-full h-48 rounded-2xl bg-gradient-to-br from-[#07090D] via-[#1B0A11] to-[#07090D] p-5 flex flex-col justify-between relative overflow-hidden border border-[#FF3158]/35 shadow-[inset_0_0_26px_rgba(255,49,88,0.14)]">
            <div className="flex items-center justify-between text-xs font-mono z-10">
              <span className="text-[#FF3158] flex items-center gap-1.5 font-semibold">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span>Emergency SOS Concept</span>
              </span>
              <span className="text-[#F9F871]">&lt; 2s Latency</span>
            </div>

            <div className="my-auto z-10 space-y-2">
              <div className="p-2.5 rounded-xl bg-[#07090D]/90 border border-[#FF3158]/35 flex items-center justify-between text-xs font-mono">
                <span className="text-[#F5F7FA]">GPS Coordinate Latching</span>
                <span className="text-[#FF3158] font-bold tabular-nums">12.9716° N, 77.5946° E</span>
              </div>
              <div className="text-[10px] font-mono text-[#A6ADBB]">
                Multi-channel SMS + Guardian Cascade Protocol
              </div>
            </div>

            <div className="text-[11px] font-mono text-[#F5F7FA] z-10">
              Proposed Concept · Rapid Personal Distress Alert
            </div>
          </div>
        );

      case 'scholarsync':
        return (
          <div className="w-full h-56 sm:h-64 rounded-2xl bg-gradient-to-br from-[#07090D] via-[#0B1726] to-[#071812] p-5 flex flex-col justify-between relative overflow-hidden border border-[#39FF88]/35 shadow-[inset_0_0_32px_rgba(57,255,136,0.12)]">
            <div className="flex items-center justify-between text-xs font-mono z-10 gap-2">
              <span className="text-[#F5F7FA] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#39FF88]" />
                <span>ScholarSync Platform</span>
              </span>
              <span className="text-[#F9F871] font-semibold">Gemini AI Summaries</span>
            </div>

            <div className="my-auto z-10 space-y-2.5">
              <div className="p-3 rounded-xl bg-[#07090D]/90 border border-white/10 flex items-center justify-between text-xs font-mono gap-2">
                <span className="text-[#F5F7FA]">Explore · Preview · Bookmark · Download</span>
                <span className="text-[#39FF88] font-bold shrink-0">FastAPI + Supabase</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 rounded-xl bg-[#07090D]/85 border border-white/10">
                  <span className="text-[10px] font-mono text-[#A6ADBB] block">Frontend</span>
                  <span className="text-xs font-bold text-[#F5F7FA]">React + Vite</span>
                </div>
                <div className="p-2 rounded-xl bg-[#07090D]/85 border border-white/10">
                  <span className="text-[10px] font-mono text-[#A6ADBB] block">Backend</span>
                  <span className="text-xs font-bold text-[#287BFF]">Python FastAPI</span>
                </div>
                <div className="p-2 rounded-xl bg-[#07090D]/85 border border-white/10">
                  <span className="text-[10px] font-mono text-[#A6ADBB] block">Database</span>
                  <span className="text-xs font-bold text-[#39FF88]">PostgreSQL</span>
                </div>
              </div>
            </div>

            <div className="text-[11px] font-mono text-[#A6ADBB] z-10 flex items-center justify-between">
              <span>Full-Stack Academic Resource Discovery</span>
              <span className="text-[#39FF88] font-semibold">Live Deployment</span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const signiqProject = projectsData.find((p) => p.id === 'signiq')!;
  const sihProject = projectsData.find((p) => p.id === 'legal-metrology')!;
  const netsentinelProject = projectsData.find((p) => p.id === 'netsentinel')!;
  const womenSafetyProject = projectsData.find((p) => p.id === 'women-safety')!;
  const scholarSyncProject = projectsData.find((p) => p.id === 'scholarsync')!;

  return (
    <section className="py-20 sm:py-28 relative" id="projects">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-3xl">
            <p className="text-xs font-mono text-[#39FF88] mb-2 tracking-wide">
              03 · Selected Works
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F7FA] tracking-tight neon-heading-glow">
              Selected Projects &amp; Experiments
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#A6ADBB] leading-relaxed">
              Curated engineering works spanning computer vision pipelines, statutory label auditing for SIH 2026, and civic safety architectures.
            </p>
          </div>

          <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-[#F9F871]">
            <Star className="w-3.5 h-3.5 fill-[#F9F871]" />
            <span>Featured &amp; Prototype Builds</span>
          </div>
        </RevealSection>

        {/* Asymmetrical Masonry Grid with 3D Tilt & Multi-Accent Hover Illumination */}
        <RevealSection delayMs={90}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
            
            {/* Card 1: SIGNIQ (Featured 8-Column Card with Animated Neon Border + Lemon Yellow Indicator) */}
            <InteractiveCard
              accent="green"
              className="lg:col-span-8 neon-border-animated neon-light-sweep p-6 sm:p-8 group"
            >
              <div>
                <div className="mb-6">
                  {renderProjectVisual('signiq', true)}
                </div>

                {/* Clean Unboxed Metadata + Lemon Yellow Featured Indicator */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-[#F9F871] font-bold neon-text-yellow">
                      <Star className="w-3.5 h-3.5 fill-[#F9F871]" />
                      Featured
                    </span>
                    <span aria-hidden="true" className="text-white/25">·</span>
                    <span className="text-[#39FF88] font-semibold">Prototype Verified · ASL Recognition</span>
                  </div>
                  <span className="text-[#A6ADBB]">AI &amp; Computer Vision</span>
                </div>

                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#F5F7FA] group-hover:text-[#39FF88] transition-colors mb-2">
                  SignIQ – AI-Powered Hand Gesture Recognition
                </h3>

                <p className="text-sm text-[#A6ADBB] leading-relaxed mb-6">
                  AI-powered hand gesture recognition prototype using MediaPipe Hands, recognising 20 out of 26 ASL fingerspelling letters in real time from standard consumer webcams without specialized hardware.
                </p>

                {/* Blue Technology Stack Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {signiqProject.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-[#287BFF]/10 border border-[#287BFF]/35 text-xs font-mono text-[#287BFF] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <a
                    href={signiqProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-full bg-[#07090D]/90 hover:bg-[#287BFF]/20 text-[#A6ADBB] hover:text-[#F5F7FA] transition-all border border-[#287BFF]/35 hover:border-[#287BFF]"
                    title="GitHub Repository"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <span className="text-xs font-mono text-[#A6ADBB]">Python · MediaPipe · OpenCV</span>
                </div>

                <button
                  onClick={(e) => {
                    triggerButtonRipple(e);
                    setActiveModalProject(signiqProject);
                  }}
                  className="relative overflow-hidden w-12 h-12 rounded-full bg-[#39FF88] hover:bg-[#62FFA0] text-[#07090D] flex items-center justify-center transition-all duration-200 shadow-[0_0_20px_rgba(57,255,136,0.45)] hover:shadow-[0_0_30px_rgba(57,255,136,0.7)] group-hover:scale-105 cursor-pointer"
                  title="Inspect Architecture"
                  aria-label="Inspect SignIQ Architecture"
                >
                  <ArrowUpRight className="w-5 h-5" />
                </button>
              </div>
            </InteractiveCard>

            {/* Card 2: LEGAL METROLOGY COMPLIANCE CHECKER (4 Columns - Blue/Red Hover) */}
            <InteractiveCard
              accent="blue"
              className="lg:col-span-4 p-6 sm:p-7 group"
            >
              <div>
                <div className="mb-5">
                  {renderProjectVisual('legal-metrology')}
                </div>

                <div className="flex items-center justify-between mb-3 text-xs font-mono">
                  <span className="text-[#287BFF] font-semibold">SIH 2026 Initiative</span>
                  <span className="text-[#A6ADBB]">Hackathon</span>
                </div>

                <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#F5F7FA] group-hover:text-[#287BFF] transition-colors mb-2">
                  Legal Metrology Compliance Checker
                </h3>

                <p className="text-xs sm:text-sm text-[#A6ADBB] leading-relaxed mb-5">
                  An intelligent compliance checking solution concept for packaged commodities combining image processing, OCR, AI-assisted interpretation and rule-based validation.
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {sihProject.technologies.slice(0, 4).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 rounded-md bg-[#287BFF]/10 border border-[#287BFF]/35 text-[11px] font-mono text-[#287BFF] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <a
                  href={sihProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full bg-[#07090D]/90 hover:bg-[#287BFF]/20 text-[#A6ADBB] hover:text-[#F5F7FA] border border-[#287BFF]/35 hover:border-[#287BFF] transition-all"
                  title="GitHub Repository"
                >
                  <Github className="w-4 h-4" />
                </a>

                <button
                  onClick={(e) => {
                    triggerButtonRipple(e);
                    setActiveModalProject(sihProject);
                  }}
                  className="relative overflow-hidden w-10 h-10 rounded-full bg-[#39FF88] hover:bg-[#62FFA0] text-[#07090D] flex items-center justify-center transition-all shadow-[0_0_16px_rgba(57,255,136,0.38)] hover:shadow-[0_0_26px_rgba(57,255,136,0.65)] group-hover:scale-105 cursor-pointer"
                  title="Inspect Architecture"
                  aria-label="Inspect Legal Metrology Architecture"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </InteractiveCard>

            {/* Card 3: NETSENTINEL (6 Columns - Crimson Red Hover Illumination) */}
            <InteractiveCard
              accent="red"
              className="lg:col-span-6 p-6 sm:p-7 group"
            >
              <div>
                <div className="mb-5">
                  {renderProjectVisual('netsentinel')}
                </div>

                <div className="flex items-center justify-between mb-3 text-xs font-mono">
                  <span className="text-[#FF3158] font-semibold">Prototype Concept</span>
                  <span className="text-[#A6ADBB]">Security</span>
                </div>

                <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#F5F7FA] group-hover:text-[#FF3158] transition-colors mb-2">
                  NetSentinel – Network Intrusion Detection
                </h3>

                <p className="text-xs sm:text-sm text-[#A6ADBB] leading-relaxed mb-5">
                  AI-powered network intrusion and cyber-threat visualisation concept analyzing packet flow metrics to identify anomalies and port scans.
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {netsentinelProject.technologies.slice(0, 4).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 rounded-md bg-[#287BFF]/10 border border-[#287BFF]/35 text-[11px] font-mono text-[#287BFF] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <a
                  href={netsentinelProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full bg-[#07090D]/90 hover:bg-[#FF3158]/20 text-[#A6ADBB] hover:text-[#F5F7FA] border border-[#FF3158]/35 hover:border-[#FF3158] transition-all"
                  title="GitHub Repository"
                >
                  <Github className="w-4 h-4" />
                </a>

                <button
                  onClick={(e) => {
                    triggerButtonRipple(e);
                    setActiveModalProject(netsentinelProject);
                  }}
                  className="relative overflow-hidden w-10 h-10 rounded-full bg-[#39FF88] hover:bg-[#62FFA0] text-[#07090D] flex items-center justify-center transition-all shadow-[0_0_16px_rgba(57,255,136,0.38)] hover:shadow-[0_0_26px_rgba(57,255,136,0.65)] group-hover:scale-105 cursor-pointer"
                  title="Inspect Architecture"
                  aria-label="Inspect NetSentinel Architecture"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </InteractiveCard>

            {/* Card 4: WOMEN SAFETY ALERT SYSTEM (6 Columns - Crimson Red Hover Illumination) */}
            <InteractiveCard
              accent="red"
              className="lg:col-span-6 p-6 sm:p-7 group"
            >
              <div>
                <div className="mb-5">
                  {renderProjectVisual('women-safety')}
                </div>

                <div className="flex items-center justify-between mb-3 text-xs font-mono">
                  <span className="text-[#FF3158] font-semibold">Proposed Concept</span>
                  <span className="text-[#A6ADBB]">Social Good</span>
                </div>

                <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#F5F7FA] group-hover:text-[#FF3158] transition-colors mb-2">
                  Women Safety Alert System
                </h3>

                <p className="text-xs sm:text-sm text-[#A6ADBB] leading-relaxed mb-5">
                  A technology-based safety solution concept formulated with discrete hardware triggers, real-time GPS coordinate packaging, and distress beacon dispatch.
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {womenSafetyProject.technologies.slice(0, 4).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 rounded-md bg-[#287BFF]/10 border border-[#287BFF]/35 text-[11px] font-mono text-[#287BFF] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <a
                  href={womenSafetyProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full bg-[#07090D]/90 hover:bg-[#FF3158]/20 text-[#A6ADBB] hover:text-[#F5F7FA] border border-[#FF3158]/35 hover:border-[#FF3158] transition-all"
                  title="GitHub Repository"
                >
                  <Github className="w-4 h-4" />
                </a>

                <button
                  onClick={(e) => {
                    triggerButtonRipple(e);
                    setActiveModalProject(womenSafetyProject);
                  }}
                  className="relative overflow-hidden w-10 h-10 rounded-full bg-[#39FF88] hover:bg-[#62FFA0] text-[#07090D] flex items-center justify-center transition-all shadow-[0_0_16px_rgba(57,255,136,0.38)] hover:shadow-[0_0_26px_rgba(57,255,136,0.65)] group-hover:scale-105 cursor-pointer"
                  title="Inspect Architecture"
                  aria-label="Inspect Women Safety Architecture"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </InteractiveCard>

            {/* Card 5: SCHOLARSYNC (Featured 12-Column Card with Animated Border + Lemon Yellow Indicator) */}
            <InteractiveCard
              accent="green"
              className="lg:col-span-12 neon-border-animated neon-light-sweep p-6 sm:p-8 group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                <div className="lg:col-span-5">
                  {renderProjectVisual('scholarsync')}
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs font-mono">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 text-[#F9F871] font-bold neon-text-yellow">
                          <Star className="w-3.5 h-3.5 fill-[#F9F871]" />
                          Featured
                        </span>
                        <span aria-hidden="true" className="text-white/25">·</span>
                        <span className="text-[#39FF88] font-semibold">Deployed Full-Stack Web App</span>
                      </div>
                      <span className="text-[#A6ADBB]">
                        {scholarSyncProject.category}
                      </span>
                    </div>

                    <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#F5F7FA] group-hover:text-[#39FF88] transition-colors mb-2">
                      ScholarSync – AI-Powered Academic Resource Platform
                    </h3>

                    <p className="text-sm text-[#A6ADBB] leading-relaxed mb-5">
                      {scholarSyncProject.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {scholarSyncProject.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-md bg-[#287BFF]/10 border border-[#287BFF]/35 text-xs font-mono text-[#287BFF] font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={scholarSyncProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={triggerButtonRipple}
                        className="btn-neon-primary inline-flex items-center gap-2 px-5 py-2.5 text-xs whitespace-nowrap"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>

                      <a
                        href={scholarSyncProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-neon-secondary inline-flex items-center gap-2 px-5 py-2.5 text-xs whitespace-nowrap"
                      >
                        <Github className="w-3.5 h-3.5 text-[#287BFF]" />
                        <span>GitHub</span>
                      </a>
                    </div>

                    <button
                      onClick={(e) => {
                        triggerButtonRipple(e);
                        setActiveModalProject(scholarSyncProject);
                      }}
                      className="relative overflow-hidden w-11 h-11 rounded-full bg-[#39FF88] hover:bg-[#62FFA0] text-[#07090D] flex items-center justify-center transition-all duration-200 shadow-[0_0_18px_rgba(57,255,136,0.45)] hover:shadow-[0_0_28px_rgba(57,255,136,0.7)] group-hover:scale-105 cursor-pointer"
                      title="Inspect Architecture"
                      aria-label="Inspect ScholarSync Architecture"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </InteractiveCard>

          </div>
        </RevealSection>

      </div>

      {/* Case Study Detail Modal */}
      <ProjectDetailModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};
