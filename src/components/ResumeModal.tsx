import React, { useState } from 'react';
import { X, Printer, Copy, Check, Mail, MapPin, GraduationCap, Briefcase } from 'lucide-react';
import { personalInfo, educationData, projectsData } from '../data/portfolioData';
import { triggerButtonRipple } from './InteractivePrimitives';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerButtonRipple(e);
    window.print();
  };

  const handleCopySummary = () => {
    const text = `ABIRAMI - Aspiring AI Engineer | B.Tech CSE (AI & ML) Student at REVA University\nEmail: ${personalInfo.email}\nEducation: ${educationData.degree} - ${educationData.major}, ${educationData.institution} (${educationData.period})\nKey Projects: SignIQ (Hand Gesture Recognition - 20/26 ASL letters), Legal Metrology Compliance Checker (SIH 2026), NetSentinel (NIDS)\nSkills: Python, C, C++, Java, MediaPipe, OpenCV, PaddleOCR, NumPy, Pandas, Scikit-learn, Git`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#07090D]/90 backdrop-blur-md transition-opacity no-print"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="neon-border-animated relative w-full max-w-4xl rounded-3xl bg-[#0D1118]/95 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.92),0_0_50px_rgba(57,255,136,0.2)] p-6 sm:p-10 z-10 max-h-[92vh] overflow-y-auto text-[#F5F7FA]">
        
        {/* Top Control Bar */}
        <div className="flex flex-wrap items-center justify-between pb-6 border-b border-white/10 no-print gap-4">
          <span className="font-mono text-xs tracking-wider text-[#39FF88] font-semibold">
            Verified Academic Resume
          </span>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handleCopySummary}
              className="btn-neon-secondary px-3.5 py-1.5 text-xs font-mono flex items-center gap-1.5 cursor-pointer"
              title="Copy plain-text summary"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#39FF88]" /> : <Copy className="w-3.5 h-3.5 text-[#287BFF]" />}
              <span>{copied ? 'Copied' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="btn-neon-primary px-4 py-1.5 text-xs flex items-center gap-1.5 cursor-pointer"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-[#A6ADBB] hover:text-[#F5F7FA] hover:bg-[#287BFF]/20 border border-transparent hover:border-[#287BFF]/45 transition-colors ml-1 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Document Container */}
        <div className="mt-8 space-y-8 text-sm text-[#A6ADBB] font-sans">
          
          {/* Header Block */}
          <div className="border-b border-white/10 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#F5F7FA] tracking-tight">
                {personalInfo.name}
              </h1>
              <span className="text-sm font-mono text-[#39FF88] font-semibold">
                {personalInfo.role}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-y-1 gap-x-4 mt-2 text-xs text-[#A6ADBB] font-mono">
              <span className="flex items-center gap-1">
                <Mail className="w-3 h-3 text-[#287BFF]" />
                {personalInfo.email}
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#39FF88]" />
                {educationData.institution}, {personalInfo.location}
              </span>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-[#F5F7FA] leading-relaxed">
              {personalInfo.bioSnippet}
            </p>
          </div>

          {/* Education Block */}
          <div>
            <h2 className="text-xs font-mono tracking-widest text-[#287BFF] mb-3 flex items-center gap-2 font-semibold">
              <GraduationCap className="w-4 h-4 text-[#39FF88]" />
              <span>Education</span>
            </h2>
            <div className="p-4 rounded-2xl bg-[#07090D]/85 border border-white/10 space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-[#F5F7FA] font-semibold text-sm">
                <span>{educationData.degree}</span>
                <span className="font-mono text-xs text-[#39FF88] font-normal tabular-nums">{educationData.period}</span>
              </div>
              <p className="text-xs text-[#287BFF] font-semibold">
                {educationData.major}
              </p>
              <p className="text-xs text-[#A6ADBB]">
                {educationData.institution} · {educationData.location}
              </p>
              <div className="pt-2 text-xs text-[#A6ADBB]">
                <span className="font-mono text-[11px] text-[#F5F7FA]">Relevant Coursework: </span>
                {educationData.keyCoursework.slice(0, 6).join(', ')}
              </div>
            </div>
          </div>

          {/* Technical Skills Block */}
          <div>
            <h2 className="text-xs font-mono tracking-widest text-[#287BFF] mb-3 font-semibold">
              Technical Core Competencies
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-[#07090D]/85 border border-white/10 space-y-1">
                <span className="font-mono text-[11px] text-[#287BFF] block font-semibold">
                  Programming Languages
                </span>
                <span className="text-[#F5F7FA]">Python, C, C++, Java</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#07090D]/85 border border-white/10 space-y-1">
                <span className="font-mono text-[11px] text-[#39FF88] block font-semibold">
                  AI &amp; Computer Vision
                </span>
                <span className="text-[#F5F7FA]">MediaPipe Hands, OCR, PaddleOCR exploration, OpenCV, Image Processing</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#07090D]/85 border border-white/10 space-y-1">
                <span className="font-mono text-[11px] text-[#FF3158] block font-semibold">
                  Data Science &amp; Analytics
                </span>
                <span className="text-[#F5F7FA]">NumPy, Pandas, Matplotlib, Seaborn, Exploratory Data Analysis (EDA)</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#07090D]/85 border border-white/10 space-y-1">
                <span className="font-mono text-[11px] text-[#F9F871] block font-semibold">
                  Web &amp; Developer Tools
                </span>
                <span className="text-[#F5F7FA]">HTML5, CSS3, Git, GitHub, VS Code, Jupyter Notebook</span>
              </div>
            </div>
          </div>

          {/* Key Projects Block */}
          <div>
            <h2 className="text-xs font-mono tracking-widest text-[#287BFF] mb-3 flex items-center gap-2 font-semibold">
              <Briefcase className="w-4 h-4 text-[#39FF88]" />
              <span>Key Projects &amp; Technical Initiatives</span>
            </h2>

            <div className="space-y-4">
              {projectsData.slice(0, 3).map((proj) => (
                <div
                  key={proj.id}
                  className="p-4 rounded-2xl bg-[#07090D]/85 border border-white/10 space-y-1.5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="text-[#F5F7FA] font-semibold text-sm">
                      {proj.title} – {proj.tagline}
                    </span>
                    <span className="text-[11px] font-mono text-[#39FF88] font-semibold">
                      {proj.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#A6ADBB] leading-relaxed">
                    {proj.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-mono text-[#287BFF]">
                    {proj.technologies.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Transparent Internship Status */}
          <div>
            <h2 className="text-xs font-mono tracking-widest text-[#287BFF] mb-3 font-semibold">
              Professional Availability &amp; Internship Readiness
            </h2>
            <div className="p-4 rounded-2xl bg-[#07090D]/85 border border-[#39FF88]/30 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#F5F7FA]">Target Roles: AI/ML Engineering Intern, Computer Vision Intern</span>
                <span className="font-mono text-[#F9F871] font-semibold">Summer 2026 / Pre-Final Year</span>
              </div>
              <p className="text-xs text-[#A6ADBB]">
                Prepared with hands-on computer vision implementations (MediaPipe, PaddleOCR), data wrangling in Pandas, and algorithmic coding in C/C++/Python. Available for roles in Bengaluru, hybrid, or remote setups.
              </p>
            </div>
          </div>

        </div>

        {/* Modal Close CTA */}
        <div className="mt-8 pt-6 border-t border-white/10 flex justify-end no-print">
          <button
            onClick={onClose}
            className="btn-neon-primary px-6 py-2.5 text-xs cursor-pointer"
          >
            Close Resume
          </button>
        </div>

      </div>
    </div>
  );
};
