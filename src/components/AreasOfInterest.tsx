import React from 'react';
import { Brain, Cpu, Eye, BarChart2, Terminal, Sparkles, Lightbulb, CheckCircle2, Quote } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { InteractiveCard, RevealSection } from './InteractivePrimitives';

export const AreasOfInterest: React.FC = () => {
  const interests = [
    { title: 'Artificial Intelligence', subtitle: 'Neural systems & deep learning architectures', accent: 'green' as const, iconColor: 'text-[#39FF88]', border: 'border-[#39FF88]/40', numColor: 'text-[#39FF88]', icon: Brain },
    { title: 'Machine Learning', subtitle: 'Supervised models & statistical evaluation', accent: 'blue' as const, iconColor: 'text-[#287BFF]', border: 'border-[#287BFF]/40', numColor: 'text-[#287BFF]', icon: Cpu },
    { title: 'Data Science', subtitle: 'Wrangling, hypothesis testing & visual narratives', accent: 'red' as const, iconColor: 'text-[#FF3158]', border: 'border-[#FF3158]/40', numColor: 'text-[#FF3158]', icon: BarChart2 },
    { title: 'Computer Vision', subtitle: 'Landmark tracking, OCR & image processing', accent: 'yellow' as const, iconColor: 'text-[#F9F871]', border: 'border-[#F9F871]/40', numColor: 'text-[#F9F871]', icon: Eye },
    { title: 'Software Development', subtitle: 'Clean, maintainable code in Python, C, C++, Java', accent: 'green' as const, iconColor: 'text-[#39FF88]', border: 'border-[#39FF88]/40', numColor: 'text-[#39FF88]', icon: Terminal },
    { title: 'Hackathons', subtitle: 'Rapid prototyping & team innovation sprints', accent: 'red' as const, iconColor: 'text-[#FF3158]', border: 'border-[#FF3158]/40', numColor: 'text-[#FF3158]', icon: Sparkles },
    { title: 'Technology Innovation', subtitle: 'Translating research into practical tooling', accent: 'blue' as const, iconColor: 'text-[#287BFF]', border: 'border-[#287BFF]/40', numColor: 'text-[#287BFF]', icon: Lightbulb },
    { title: 'Problem Solving', subtitle: 'Data structures, algorithms & civic applications', accent: 'yellow' as const, iconColor: 'text-[#F9F871]', border: 'border-[#F9F871]/40', numColor: 'text-[#F9F871]', icon: CheckCircle2 },
  ];

  return (
    <section className="py-20 sm:py-28 relative" id="interests">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <RevealSection className="max-w-3xl mb-12 sm:mb-16">
          <p className="text-xs font-mono text-[#F9F871] mb-2 tracking-wide">
            05 · Focus &amp; Curiosity
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F7FA] tracking-tight neon-heading-glow">
            Personal Interests &amp; Research Domains
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#A6ADBB] leading-relaxed">
            Where my curiosity and engineering focus converge across perception, modeling, and rapid innovation.
          </p>
        </RevealSection>

        {/* 8 Interactive Neon Glass Cards Grid */}
        <RevealSection delayMs={90}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
            {interests.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <InteractiveCard
                  key={idx}
                  accent={item.accent}
                  className="p-5 sm:p-6 group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-2.5 rounded-xl bg-[#07090D]/90 border ${item.border} transition-transform duration-300 group-hover:scale-105`}>
                      <IconComp className={`w-4 h-4 ${item.iconColor}`} />
                    </div>
                    <span className={`font-mono text-xs font-semibold tabular-nums ${item.numColor}`}>
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-editorial text-lg font-bold text-[#F5F7FA] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#A6ADBB] leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </InteractiveCard>
              );
            })}
          </div>
        </RevealSection>

        {/* Personal Statement Card */}
        <RevealSection delayMs={150}>
          <div className="neon-border-animated neon-light-sweep relative rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.88),0_0_40px_rgba(57,255,136,0.16)] p-8 sm:p-14 bg-gradient-to-r from-[#090F17] via-[#0D1118] to-[#0A1412] backdrop-blur-xl">
            <div
              className="absolute -top-12 -right-12 w-80 h-80 rounded-full blur-3xl pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(57, 255, 136, 0.22), rgba(40, 123, 255, 0.14), transparent 70%)' }}
            />
            <div
              className="absolute -bottom-16 -left-12 w-72 h-72 rounded-full blur-3xl pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(255, 49, 88, 0.16), transparent 70%)' }}
            />
            
            <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center space-y-6">
              <div className="w-12 h-12 rounded-full bg-[#39FF88] text-[#07090D] flex items-center justify-center shadow-[0_0_26px_rgba(57,255,136,0.55)]">
                <Quote className="w-5 h-5 fill-[#07090D]" />
              </div>

              <blockquote className="font-editorial text-2xl sm:text-4xl lg:text-[40px] font-bold text-[#F5F7FA] leading-snug tracking-tight neon-heading-glow">
                &ldquo;{personalInfo.portfolioMotto}&rdquo;
              </blockquote>

              <div className="pt-2">
                <span className="text-sm sm:text-base font-semibold text-[#F5F7FA] tracking-wide block">
                  ABIRAMI PRAKASH
                </span>
                <span className="text-xs font-mono text-[#287BFF] tracking-wider block mt-0.5 font-semibold">
                  Aspiring AI Engineer · REVA University
                </span>
              </div>
            </div>
          </div>
        </RevealSection>

      </div>
    </section>
  );
};
