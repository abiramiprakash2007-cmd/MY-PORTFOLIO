import React from 'react';
import { GraduationCap, Briefcase, MapPin, CheckCircle2, Mail, AlertCircle, Trophy, Cpu, BookOpen, Users } from 'lucide-react';
import { educationData, internshipData, personalInfo, professionalDevelopmentData } from '../data/portfolioData';
import { InteractiveCard, RevealSection, triggerButtonRipple } from './InteractivePrimitives';

const MILESTONE_STYLES = [
  {
    accent: 'yellow' as const,
    text: 'text-[#F9F871]',
    dot: 'bg-[#F9F871] shadow-[0_0_16px_rgba(249,248,113,0.85)]',
    border: 'border-[#F9F871]/35',
    tagBg: 'bg-[#F9F871]/10 border-[#F9F871]/35 text-[#F9F871]',
    icon: Trophy,
  },
  {
    accent: 'green' as const,
    text: 'text-[#39FF88]',
    dot: 'bg-[#39FF88] shadow-[0_0_16px_rgba(57,255,136,0.85)]',
    border: 'border-[#39FF88]/35',
    tagBg: 'bg-[#39FF88]/10 border-[#39FF88]/35 text-[#39FF88]',
    icon: Cpu,
  },
  {
    accent: 'blue' as const,
    text: 'text-[#287BFF]',
    dot: 'bg-[#287BFF] shadow-[0_0_16px_rgba(40,123,255,0.85)]',
    border: 'border-[#287BFF]/35',
    tagBg: 'bg-[#287BFF]/10 border-[#287BFF]/35 text-[#287BFF]',
    icon: BookOpen,
  },
  {
    accent: 'red' as const,
    text: 'text-[#FF3158]',
    dot: 'bg-[#FF3158] shadow-[0_0_16px_rgba(255,49,88,0.85)]',
    border: 'border-[#FF3158]/35',
    tagBg: 'bg-[#FF3158]/10 border-[#FF3158]/35 text-[#FF3158]',
    icon: Users,
  },
];

export const ExperienceEducation: React.FC = () => {
  const handleRecruiterEmail = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerButtonRipple(e);
    const subject = encodeURIComponent('AI & ML Engineering Internship Opportunity - 2026/2027 Cohort');
    const body = encodeURIComponent(
      `Hi ABIRAMI PRAKASH,\n\nWe came across your portfolio and your projects (including SignIQ and your SIH 2026 work). We would like to discuss an AI/ML internship opportunity with our engineering team at [Organisation Name].\n\nBest regards,\n[Recruiter / Engineering Lead Name]`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const internship = internshipData[0];

  return (
    <section className="py-20 sm:py-28 relative" id="experience">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <RevealSection className="max-w-3xl mb-12 sm:mb-16">
          <p className="text-xs font-mono text-[#287BFF] mb-2 tracking-wide">
            04 · Background &amp; Timeline
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F7FA] tracking-tight neon-heading-glow">
            My Journey
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#A6ADBB] leading-relaxed">
            Academic grounding at REVA University paired with practical preparation for upcoming industrial artificial intelligence internships.
          </p>
        </RevealSection>

        {/* Two-Column Grid: Education & Internship Readiness */}
        <RevealSection delayMs={90}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-20">
            
            {/* Left: Education Card */}
            <InteractiveCard accent="blue" className="lg:col-span-6 p-7 sm:p-9">
              <div className="space-y-6">
                
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2.5 rounded-xl bg-[#07090D]/90 border border-[#287BFF]/45 text-[#287BFF] shadow-[0_0_14px_rgba(40,123,255,0.22)]">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-[#287BFF] block font-semibold">Formal Education</span>
                      <span className="text-sm font-semibold text-[#F5F7FA]">Undergraduate Degree</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-[#A6ADBB] tabular-nums">{educationData.period}</span>
                </div>

                {/* Degree Title & Institution */}
                <div>
                  <h3 className="font-editorial text-2xl font-bold text-[#F5F7FA]">
                    {educationData.degree}
                  </h3>
                  <p className="text-sm font-semibold text-[#39FF88] mt-1">
                    {educationData.major}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-2 text-xs text-[#A6ADBB] font-mono">
                    <span className="text-[#F5F7FA] font-medium">{educationData.institution}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#287BFF]" />
                      {educationData.location}
                    </span>
                  </div>
                </div>

                {/* Coursework Matrix */}
                <div className="space-y-2.5">
                  <span className="text-xs font-mono text-[#A6ADBB] block">
                    Key Technical Coursework:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                    {educationData.keyCoursework.map((course, idx) => (
                      <div
                        key={idx}
                        className="py-1.5 border-b border-white/8 text-xs text-[#F5F7FA] flex items-center gap-2"
                      >
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${idx % 2 === 0 ? 'bg-[#39FF88]' : 'bg-[#287BFF]'}`} />
                        <span>{course}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Academic Highlights */}
                <div className="pt-4 border-t border-white/10 space-y-2">
                  <span className="text-xs font-mono text-[#A6ADBB] block">
                    Academic Focus &amp; Culture:
                  </span>
                  <ul className="space-y-2">
                    {educationData.academicHighlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-[#A6ADBB]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#39FF88] mt-0.5 shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#A6ADBB]">
                <span>Specialization in AI &amp; Machine Learning</span>
                <span className="text-[#287BFF] font-semibold tabular-nums">REVA 2023 - 2027</span>
              </div>
            </InteractiveCard>

            {/* Right: Internship Experience Card */}
            <InteractiveCard accent="green" className="lg:col-span-6 p-7 sm:p-9">
              <div className="space-y-6">
                
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10 gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2.5 rounded-xl bg-[#07090D]/90 border border-[#39FF88]/45 text-[#39FF88] shadow-[0_0_14px_rgba(57,255,136,0.22)]">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-[#39FF88] block font-semibold">Industry Experience</span>
                      <span className="text-sm font-semibold text-[#F5F7FA]">Target 2026/2027 Cohort</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-[#39FF88] font-semibold whitespace-nowrap">
                    Open for Opportunities
                  </span>
                </div>

                {/* Role & Organisation */}
                <div>
                  <h3 className="font-editorial text-2xl font-bold text-[#F5F7FA]">
                    {internship.role}
                  </h3>
                  <p className="text-sm font-semibold text-[#287BFF] mt-1">
                    {internship.company}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-2 text-xs text-[#A6ADBB] font-mono">
                    <span>{internship.duration}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#39FF88]" />
                      {internship.location}
                    </span>
                  </div>
                </div>

                {/* Transparent Disclosure */}
                <div className="p-3.5 rounded-xl bg-[#07090D]/90 border border-[#FF3158]/30 flex items-start gap-2.5 text-xs text-[#A6ADBB]">
                  <AlertCircle className="w-4 h-4 text-[#FF3158] mt-0.5 shrink-0" />
                  <span>
                    <strong className="text-[#F5F7FA]">Transparent Profile: </strong>
                    Never inventing professional experience. Below are structured responsibilities, technologies, and learning outcomes prepared for engineering teams.
                  </span>
                </div>

                {/* Responsibilities */}
                <div className="space-y-2">
                  <span className="text-xs font-mono text-[#A6ADBB] block">
                    Responsibilities &amp; Deliverables:
                  </span>
                  <ul className="space-y-2">
                    {internship.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-[#A6ADBB]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#287BFF] mt-0.5 shrink-0" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="space-y-2 pt-2">
                  <span className="text-xs font-mono text-[#A6ADBB] block">
                    Deployable Stack:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {internship.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-md bg-[#287BFF]/10 border border-[#287BFF]/30 text-xs font-mono text-[#287BFF] font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Recruiter Action */}
              <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xs font-mono text-[#A6ADBB]">Recruiting for Summer 2026?</span>
                <button
                  onClick={handleRecruiterEmail}
                  className="btn-neon-primary w-full sm:w-auto px-5 py-2.5 text-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Inquire for Internship</span>
                </button>
              </div>
            </InteractiveCard>

          </div>
        </RevealSection>

        {/* Animated Vertical Timeline: Technical Milestones & Initiatives */}
        <RevealSection delayMs={140}>
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono text-[#F9F871] mb-1.5 tracking-wide">
                Milestones &amp; Technical Initiatives
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#F5F7FA] neon-heading-glow">
                Hackathons, Research &amp; Academic Trajectory
              </h3>
            </div>
            <span className="text-xs font-mono text-[#A6ADBB]">
              Verified Academic &amp; Hackathon Record
            </span>
          </div>

          <div className="relative pl-8 sm:pl-12 space-y-8">
            {/* Animated Vertical Neon Timeline Line */}
            <div
              className="absolute left-3 sm:left-4 top-2 bottom-2 w-[3px] rounded-full animate-timeline-line shadow-[0_0_16px_rgba(57,255,136,0.45)]"
              aria-hidden="true"
            />

            {professionalDevelopmentData.map((item, idx) => {
              const style = MILESTONE_STYLES[idx % MILESTONE_STYLES.length];
              const IconComp = style.icon;
              return (
                <div key={item.title} className="relative">
                  {/* Neon Milestone Indicator Dot */}
                  <div
                    className={`absolute -left-[25px] sm:-left-[37px] top-7 w-4 h-4 rounded-full border-2 border-[#07090D] ${style.dot} ${
                      idx === 0 ? 'animate-pulse-halo' : ''
                    }`}
                    aria-hidden="true"
                  />

                  <InteractiveCard accent={style.accent} className={`p-6 sm:p-8 ${style.border}`}>
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                      <div className="space-y-3 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                          <span className={`font-semibold ${style.text}`}>{item.category}</span>
                          <span aria-hidden="true" className="text-white/25">·</span>
                          <span className="text-[#A6ADBB]">{item.period}</span>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className={`p-2.5 rounded-xl bg-[#07090D]/90 border ${style.border} shrink-0`}>
                            <IconComp className={`w-4 h-4 ${style.text}`} />
                          </div>
                          <div>
                            <h4 className="font-editorial text-xl sm:text-2xl font-bold text-[#F5F7FA]">
                              {item.title}
                            </h4>
                            <p className="text-sm text-[#A6ADBB] leading-relaxed mt-1.5">
                              {item.description}
                            </p>
                          </div>
                        </div>

                        <ul className="space-y-1.5 pt-2">
                          {item.keyOutcomes.map((outcome, oIdx) => (
                            <li key={oIdx} className="flex items-start gap-2 text-xs sm:text-sm text-[#A6ADBB]">
                              <CheckCircle2 className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${style.text}`} />
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Distinct Accent Tags */}
                      <div className="flex flex-wrap lg:flex-col lg:items-end gap-2 shrink-0">
                        {item.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className={`px-2.5 py-1 rounded-md border text-[11px] font-mono font-medium whitespace-nowrap ${style.tagBg}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </InteractiveCard>
                </div>
              );
            })}
          </div>
        </RevealSection>

      </div>
    </section>
  );
};
