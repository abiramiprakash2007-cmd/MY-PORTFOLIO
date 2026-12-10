import React from 'react';
import { X, ExternalLink, Github, CheckCircle2, Layers, GitBranch, UserCheck } from 'lucide-react';
import { Project } from '../types/portfolio';
import { triggerButtonRipple } from './InteractivePrimitives';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  const getContributionNotes = (id: string) => {
    switch (id) {
      case 'signiq':
        return 'Architected the real-time skeletal coordinate normalization pipeline using Google MediaPipe Hands, calibrated 21 3D landmarks for wrist-invariance, and implemented geometric classification mapping 20 of 26 ASL fingerspelling gestures.';
      case 'legal-metrology':
        return 'Formulated the image preprocessing and text extraction pipeline using PaddleOCR and regular expression validation rules for the Smart India Hackathon 2026 initiative, verifying mandatory statutory declarations on packaged goods labels.';
      case 'netsentinel':
        return 'Conducted extensive exploratory data analysis with Pandas and Seaborn on network packet flow metrics, engineered byte-ratio features, and evaluated comparative ML classification algorithms for anomaly detection.';
      case 'women-safety':
        return 'Conceptualized low-friction trigger mechanisms (discrete button shortcut sequences) paired with lightweight GPS coordinate packaging and multi-channel distress beacon dispatch logic.';
      case 'scholarsync':
        return 'Built the full-stack academic resource discovery platform using React, Vite, and Python FastAPI with Supabase PostgreSQL storage, and integrated Google Gemini AI to generate concise summaries of academic study materials.';
      default:
        return 'System architecture design, data wrangling, and pipeline prototyping.';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#07090D]/90 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="neon-border-animated relative w-full max-w-3xl rounded-3xl bg-[#0D1118]/95 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.92),0_0_50px_rgba(57,255,136,0.2)] p-6 sm:p-9 z-10 max-h-[92vh] overflow-y-auto text-[#F5F7FA]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#A6ADBB] hover:text-[#F5F7FA] bg-[#07090D]/80 hover:bg-[#39FF88]/15 border border-white/15 hover:border-[#39FF88]/55 transition-colors cursor-pointer"
          aria-label="Close project modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Status & Title */}
        <div className="space-y-3 pr-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="text-[#39FF88] font-semibold">{project.status}</span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <span className="text-[#A6ADBB]">{project.category}</span>
          </div>

          <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#F5F7FA]">
            {project.title}
          </h3>
          <p className="text-sm sm:text-base text-[#287BFF] font-semibold">
            {project.tagline}
          </p>
        </div>

        {/* Content Body */}
        <div className="mt-6 space-y-6 text-sm text-[#A6ADBB]">
          
          {/* Detailed Overview */}
          <div>
            <h4 className="text-xs font-mono tracking-wider text-[#287BFF] mb-2 flex items-center gap-2 font-semibold">
              <Layers className="w-4 h-4 text-[#39FF88]" />
              <span>Project Architecture &amp; Overview</span>
            </h4>
            <p className="text-sm leading-relaxed text-[#F5F7FA]">
              {project.fullOverview}
            </p>
          </div>

          {/* Abirami's Specific Contribution */}
          <div className="p-4 rounded-2xl bg-[#07090D]/85 border border-[#39FF88]/25 space-y-1.5">
            <span className="text-xs font-mono tracking-wider text-[#39FF88] flex items-center gap-2 font-semibold">
              <UserCheck className="w-4 h-4 text-[#39FF88]" />
              <span>ABIRAMI PRAKASH&apos;s Contribution</span>
            </span>
            <p className="text-xs sm:text-sm leading-relaxed text-[#F5F7FA]">
              {getContributionNotes(project.id)}
            </p>
          </div>

          {/* Problem & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div className="p-4 rounded-2xl bg-[#07090D]/85 border border-[#FF3158]/25 space-y-1.5">
              <span className="text-xs font-mono text-[#FF3158] tracking-wider block font-semibold">
                The Problem
              </span>
              <p className="text-xs sm:text-sm leading-relaxed text-[#A6ADBB]">
                {project.problemStatement}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#07090D]/85 border border-[#39FF88]/25 space-y-1.5">
              <span className="text-xs font-mono text-[#39FF88] tracking-wider block font-semibold">
                The Solution Approach
              </span>
              <p className="text-xs sm:text-sm leading-relaxed text-[#A6ADBB]">
                {project.solutionApproach}
              </p>
            </div>
          </div>

          {/* Architecture Data Flow */}
          {project.architectureNotes && (
            <div className="p-4 rounded-2xl bg-[#07090D] border border-[#287BFF]/25">
              <span className="text-xs font-mono text-[#F9F871] tracking-wider block mb-2 flex items-center gap-2 font-semibold">
                <GitBranch className="w-3.5 h-3.5 text-[#39FF88]" />
                <span>Data Flow &amp; Model Pipeline</span>
              </span>
              <p className="font-mono text-xs text-[#A6ADBB] leading-relaxed">
                {project.architectureNotes}
              </p>
            </div>
          )}

          {/* Key Features */}
          <div>
            <h4 className="text-xs font-mono tracking-wider text-[#287BFF] mb-3 font-semibold">
              Key Capabilities &amp; Features
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.keyFeatures.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#F5F7FA]">
                  <CheckCircle2 className="w-4 h-4 text-[#39FF88] mt-0.5 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Metrics strip if applicable */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-3 gap-3 pt-1">
              {project.metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-[#07090D]/85 border border-white/10 text-center"
                >
                  <span className="font-editorial text-sm sm:text-base font-bold text-[#F5F7FA] block tabular-nums">
                    {metric.value}
                  </span>
                  <span className="font-mono text-[10px] text-[#F9F871] tracking-wider mt-0.5 block">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Technology Badges */}
          <div>
            <h4 className="text-xs font-mono tracking-wider text-[#287BFF] mb-2.5 font-semibold">
              Technologies &amp; Frameworks
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-md bg-[#287BFF]/10 border border-[#287BFF]/35 text-xs font-mono text-[#287BFF] font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {project.demoUrl && project.demoUrl.startsWith('http') && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={triggerButtonRipple}
                className="btn-neon-primary inline-flex items-center gap-2 px-5 py-2.5 text-xs"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-neon-secondary inline-flex items-center gap-2 px-5 py-2.5 text-xs"
            >
              <Github className="w-3.5 h-3.5 text-[#287BFF]" />
              <span>GitHub Repository</span>
            </a>
          </div>

          <button
            onClick={onClose}
            className="btn-neon-primary px-6 py-2.5 text-xs cursor-pointer"
          >
            Close Overview
          </button>
        </div>
      </div>
    </div>
  );
};
