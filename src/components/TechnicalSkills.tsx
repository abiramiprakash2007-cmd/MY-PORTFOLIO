import React, { useState } from 'react';
import { Code2, Eye, BarChart3, Globe, Wrench, Copy, Check } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { InteractiveCard, RevealSection, triggerButtonRipple } from './InteractivePrimitives';

type AccentTheme = {
  cardAccent: 'green' | 'blue' | 'red' | 'yellow';
  iconColor: string;
  iconBorder: string;
  indexColor: string;
  dotColor: string;
  levelColor: string;
  barGradient: string;
};

const CATEGORY_THEMES: Record<string, AccentTheme> = {
  'AI & Computer Vision': {
    cardAccent: 'green',
    iconColor: 'text-[#39FF88]',
    iconBorder: 'border-[#39FF88]/45 shadow-[0_0_16px_rgba(57,255,136,0.22)]',
    indexColor: 'text-[#39FF88]',
    dotColor: 'bg-[#39FF88]',
    levelColor: 'text-[#39FF88]',
    barGradient: 'from-[#39FF88] to-[#287BFF]',
  },
  'Programming Languages': {
    cardAccent: 'blue',
    iconColor: 'text-[#287BFF]',
    iconBorder: 'border-[#287BFF]/45 shadow-[0_0_16px_rgba(40,123,255,0.22)]',
    indexColor: 'text-[#287BFF]',
    dotColor: 'bg-[#287BFF]',
    levelColor: 'text-[#287BFF]',
    barGradient: 'from-[#287BFF] to-[#39FF88]',
  },
  'Data Science & Analytics': {
    cardAccent: 'red',
    iconColor: 'text-[#FF3158]',
    iconBorder: 'border-[#FF3158]/45 shadow-[0_0_16px_rgba(255,49,88,0.22)]',
    indexColor: 'text-[#FF3158]',
    dotColor: 'bg-[#FF3158]',
    levelColor: 'text-[#FF3158]',
    barGradient: 'from-[#FF3158] to-[#F9F871]',
  },
  'Web Development': {
    cardAccent: 'yellow',
    iconColor: 'text-[#F9F871]',
    iconBorder: 'border-[#F9F871]/45 shadow-[0_0_16px_rgba(249,248,113,0.2)]',
    indexColor: 'text-[#F9F871]',
    dotColor: 'bg-[#F9F871]',
    levelColor: 'text-[#F9F871]',
    barGradient: 'from-[#F9F871] to-[#39FF88]',
  },
  'Developer Tools': {
    cardAccent: 'green',
    iconColor: 'text-[#39FF88]',
    iconBorder: 'border-[#39FF88]/45 shadow-[0_0_16px_rgba(57,255,136,0.22)]',
    indexColor: 'text-[#39FF88]',
    dotColor: 'bg-[#39FF88]',
    levelColor: 'text-[#39FF88]',
    barGradient: 'from-[#39FF88] to-[#F9F871]',
  },
};

export const TechnicalSkills: React.FC = () => {
  const [activeSnippet, setActiveSnippet] = useState<'mediapipe' | 'paddleocr' | 'eda'>('mediapipe');
  const [copiedCode, setCopiedCode] = useState(false);

  const getCategoryIcon = (name: string, colorClass: string) => {
    switch (name) {
      case 'AI & Computer Vision':
        return <Eye className={`w-5 h-5 ${colorClass}`} />;
      case 'Programming Languages':
        return <Code2 className={`w-5 h-5 ${colorClass}`} />;
      case 'Data Science & Analytics':
        return <BarChart3 className={`w-5 h-5 ${colorClass}`} />;
      case 'Web Development':
        return <Globe className={`w-5 h-5 ${colorClass}`} />;
      case 'Developer Tools':
        return <Wrench className={`w-5 h-5 ${colorClass}`} />;
      default:
        return <Code2 className={`w-5 h-5 ${colorClass}`} />;
    }
  };

  const codeSnippets = {
    mediapipe: `# SignIQ: MediaPipe Hand Landmark Coordinate Extraction
# 21 spatial landmarks tracking 20/26 ASL fingerspelling gestures
import cv2
import mediapipe as mp
import numpy as np

class HandGestureTracker:
    def __init__(self, max_hands=1, detection_conf=0.75):
        self.mp_hands = mp.solutions.hands
        self.hands = self.mp_hands.Hands(
            max_num_hands=max_hands,
            min_detection_confidence=detection_conf
        )
        self.mp_draw = mp.solutions.drawing_utils

    def extract_landmarks(self, frame_bgr):
        frame_rgb = cv2.cvtColor(frame_bgr, cv2.COLOR_BGR2RGB)
        results = self.hands.process(frame_rgb)
        
        landmark_coords = []
        if results.multi_hand_landmarks:
            for hand_lms in results.multi_hand_landmarks:
                for lm in hand_lms.landmark:
                    # Normalized 3D coordinates (x, y, z)
                    landmark_coords.append([lm.x, lm.y, lm.z])
                    
        return np.array(landmark_coords) if landmark_coords else None`,
    paddleocr: `# SIH 2026: Legal Metrology Compliance OCR Checker
# Automated packaged commodity label extraction
from paddleocr import PaddleOCR
import re

class MetrologyComplianceAuditor:
    def __init__(self, lang='en'):
        self.ocr = PaddleOCR(use_angle_cls=True, lang=lang)
        
    def audit_packaging_label(self, image_path):
        results = self.ocr.ocr(image_path, cls=True)
        extracted_text = " ".join([line[1][0] for block in results for line in block])
        
        # Verify statutory declarations (MRP, Mfg Date, Net Qty)
        compliance_report = {
            "mrp_detected": bool(re.search(r'(mrp|rs\\.?|inr)\\s*[\\d,]+', extracted_text, re.I)),
            "mfg_date_detected": bool(re.search(r'(mfg|pkd|date)\\s*[:.]?\\s*\\d{2}/\\d{2,4}', extracted_text, re.I)),
            "net_quantity_detected": bool(re.search(r'(net\\s*wt|quantity|qty)\\s*[:.]?\\s*\\d+\\s*(g|kg|ml|l)', extracted_text, re.I))
        }
        return compliance_report`,
    eda: `# NetSentinel: Network Traffic Telemetry & Correlation
# Anomaly detection feature engineering via Pandas
import pandas as pd
import numpy as np

def analyze_packet_telemetry(pcap_csv_path):
    df = pd.read_csv(pcap_csv_path)
    df.dropna(subset=['flow_duration', 'packet_count'], inplace=True)
    
    # Feature engineering: Bytes per packet ratio
    df['bytes_per_pkt'] = df['total_bytes'] / (df['packet_count'] + 1e-5)
    
    # Spearman rank correlation matrix for threat identification
    corr_matrix = df[['flow_duration', 'packet_count', 'bytes_per_pkt', 'flag_syn']].corr(method='spearman')
    return corr_matrix`,
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(codeSnippets[activeSnippet]);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section className="py-20 sm:py-28 relative" id="skills">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <RevealSection className="max-w-3xl mb-12 sm:mb-16">
          <p className="text-xs font-mono text-[#287BFF] mb-2 tracking-wide">
            02 · Technical Toolkit
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F7FA] tracking-tight neon-heading-glow">
            Technologies I Work With
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#A6ADBB] leading-relaxed">
            Organized across core disciplines: AI &amp; Computer Vision, Programming Languages, Data Science, Web Development, and Developer Tools.
          </p>
        </RevealSection>

        {/* Row of Distinctly Colored Glass Cards (Green, Blue, Red, Yellow) */}
        <RevealSection delayMs={90}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-14">
            {skillCategories.map((category, idx) => {
              const theme = CATEGORY_THEMES[category.categoryName] ?? CATEGORY_THEMES['AI & Computer Vision'];
              return (
                <InteractiveCard
                  key={category.categoryName}
                  accent={theme.cardAccent}
                  className="p-6 sm:p-7 group"
                >
                  <div>
                    {/* Category Top Bar with Neon-Bordered Icon */}
                    <div className="flex items-center justify-between mb-5 pb-3.5 border-b border-white/10">
                      <div className={`p-3 rounded-2xl bg-[#07090D]/90 border ${theme.iconBorder} transition-transform duration-300 group-hover:scale-105`}>
                        {getCategoryIcon(category.categoryName, theme.iconColor)}
                      </div>
                      <span className={`font-mono text-xs font-semibold tabular-nums ${theme.indexColor}`}>
                        0{idx + 1} / 05
                      </span>
                    </div>

                    <h3 className="font-editorial text-xl font-bold text-[#F5F7FA] mb-2">
                      {category.categoryName}
                    </h3>
                    <p className="text-xs text-[#A6ADBB] mb-5 leading-relaxed">
                      {category.description}
                    </p>

                    {/* Clean Hairline Skill Rows (No Nested Cards, No Fake Percentages) */}
                    <div className="divide-y divide-white/8">
                      {category.skills.map((skill, sIdx) => (
                        <div key={sIdx} className="py-2.5 first:pt-0 last:pb-0">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${theme.dotColor}`} />
                              <span className="text-xs sm:text-sm font-semibold text-[#F5F7FA] truncate">
                                {skill.name}
                              </span>
                            </div>
                            <span className={`text-[11px] font-mono shrink-0 ${skill.highlight ? theme.levelColor : 'text-[#A6ADBB]'}`}>
                              {skill.level}
                            </span>
                          </div>
                          {skill.tag && (
                            <p className="text-[11px] text-[#A6ADBB]/80 pl-3.5 mt-0.5">
                              {skill.tag}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </InteractiveCard>
              );
            })}
          </div>
        </RevealSection>

        {/* Live Code Terminal */}
        <RevealSection delayMs={150}>
          <div className="neon-border-animated rounded-3xl overflow-hidden bg-[#0A0D13]/95 shadow-[0_24px_64px_rgba(0,0,0,0.9),0_0_34px_rgba(40,123,255,0.16)]">
            {/* Terminal Title Bar */}
            <div className="bg-[#0D1118] px-5 sm:px-7 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#FF3158] shadow-[0_0_8px_rgba(255,49,88,0.65)]" />
                  <span className="w-3 h-3 rounded-full bg-[#F9F871] shadow-[0_0_8px_rgba(249,248,113,0.55)]" />
                  <span className="w-3 h-3 rounded-full bg-[#39FF88] shadow-[0_0_8px_rgba(57,255,136,0.65)]" />
                </div>
                <span className="font-mono text-xs text-[#A6ADBB] hidden sm:inline-block pl-2 border-l border-white/10">
                  abirami_pipeline.py
                </span>
              </div>

              {/* Code Selector Tabs */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={(e) => {
                    triggerButtonRipple(e);
                    setActiveSnippet('mediapipe');
                  }}
                  className={`relative overflow-hidden px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer whitespace-nowrap ${
                    activeSnippet === 'mediapipe'
                      ? 'bg-[#39FF88] text-[#07090D] font-bold shadow-[0_0_16px_rgba(57,255,136,0.5)]'
                      : 'text-[#A6ADBB] hover:text-[#F5F7FA] bg-[#07090D] border border-white/10 hover:border-[#39FF88]/45'
                  }`}
                >
                  SignIQ (MediaPipe)
                </button>
                <button
                  onClick={(e) => {
                    triggerButtonRipple(e);
                    setActiveSnippet('paddleocr');
                  }}
                  className={`relative overflow-hidden px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer whitespace-nowrap ${
                    activeSnippet === 'paddleocr'
                      ? 'bg-[#287BFF] text-[#F5F7FA] font-bold shadow-[0_0_16px_rgba(40,123,255,0.55)]'
                      : 'text-[#A6ADBB] hover:text-[#F5F7FA] bg-[#07090D] border border-white/10 hover:border-[#287BFF]/45'
                  }`}
                >
                  SIH 2026 (PaddleOCR)
                </button>
                <button
                  onClick={(e) => {
                    triggerButtonRipple(e);
                    setActiveSnippet('eda');
                  }}
                  className={`relative overflow-hidden px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer whitespace-nowrap ${
                    activeSnippet === 'eda'
                      ? 'bg-[#FF3158] text-[#F5F7FA] font-bold shadow-[0_0_16px_rgba(255,49,88,0.55)]'
                      : 'text-[#A6ADBB] hover:text-[#F5F7FA] bg-[#07090D] border border-white/10 hover:border-[#FF3158]/45'
                  }`}
                >
                  NetSentinel (EDA)
                </button>

                <button
                  onClick={handleCopyCode}
                  className="p-2 rounded-lg bg-[#07090D] hover:bg-[#287BFF]/20 text-[#A6ADBB] hover:text-[#F5F7FA] border border-[#287BFF]/35 transition-colors ml-1 cursor-pointer"
                  title="Copy code snippet"
                  aria-label="Copy code snippet"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-[#39FF88]" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Terminal Code Body */}
            <div className="bg-[#07090D] p-5 sm:p-7 overflow-x-auto text-xs sm:text-[13px] font-mono leading-relaxed text-[#F5F7FA]">
              <pre className="font-mono leading-relaxed">
                <code>{codeSnippets[activeSnippet]}</code>
              </pre>
            </div>

            {/* Terminal Footer */}
            <div className="bg-[#0D1118] px-6 py-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#A6ADBB] font-mono">
              <span>Clean, modular, documented Python implementations</span>
              <span className="text-[#F9F871] font-semibold">REVA University Lab Verified</span>
            </div>
          </div>
        </RevealSection>

      </div>
    </section>
  );
};
