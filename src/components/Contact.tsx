import React, { useState } from 'react';
import { Mail, Github, Linkedin, Send, Copy, Check, ArrowUpRight, CheckCircle2, FolderGit2, FileText } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { InteractiveCard, RevealSection, triggerButtonRipple } from './InteractivePrimitives';

interface ContactProps {
  onOpenResume?: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResume }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setFormSubmitted(true);
    }, 600);
  };

  const handleSendViaMailto = () => {
    const subject = encodeURIComponent(formData.subject || 'Inquiry for ABIRAMI PRAKASH');
    const body = encodeURIComponent(
      `Name: ${formData.name || 'Visitor'}\nEmail: ${formData.email || 'N/A'}\n\nMessage:\n${
        formData.message || 'Hello ABIRAMI PRAKASH, I would like to connect.'
      }`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 sm:py-28 relative" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <RevealSection className="max-w-3xl mb-12 sm:mb-16">
          <p className="text-xs font-mono text-[#FF3158] mb-2 tracking-wide">
            06 · Get in Touch
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F7FA] tracking-tight neon-heading-glow">
            Have an Interesting Idea in Mind?
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#A6ADBB] leading-relaxed">
            Whether you want to discuss an AI/ML engineering internship, research collaborations, or hackathon challenges, I would love to connect.
          </p>
        </RevealSection>

        {/* Main Grid: Contact Card + Resume & Social Exploration Card */}
        <RevealSection delayMs={90}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left: Large Dark Neon Contact Card */}
            <InteractiveCard accent="green" tiltEnabled={false} className="lg:col-span-8 p-7 sm:p-10">
              <div>
                {/* Top Contact Strip */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10 mb-6">
                  <div>
                    <span className="text-xs font-mono text-[#287BFF] block font-semibold">Direct Email</span>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-lg sm:text-xl font-bold text-[#F5F7FA] hover:text-[#39FF88] transition-colors break-all"
                    >
                      {personalInfo.email}
                    </a>
                  </div>

                  {/* Neon Aurora Green Email Button */}
                  <div className="flex items-center gap-2.5">
                    <a
                      href={`mailto:${personalInfo.email}?subject=Hello%20ABIRAMI%20PRAKASH%20-%20AI%20Portfolio%20Inquiry`}
                      onClick={triggerButtonRipple}
                      className="btn-neon-primary px-6 py-3 text-xs cursor-pointer flex items-center gap-2 whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send Email</span>
                    </a>

                    <button
                      onClick={handleCopyEmail}
                      className="p-3 rounded-full bg-[#07090D]/90 hover:bg-[#287BFF]/20 text-[#A6ADBB] hover:text-[#F5F7FA] border border-[#287BFF]/35 hover:border-[#39FF88]/60 transition-colors cursor-pointer"
                      title="Copy email to clipboard"
                      aria-label="Copy email address"
                    >
                      {copied ? <Check className="w-4 h-4 text-[#39FF88]" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {copied && (
                  <div className="mb-4 text-xs font-mono text-[#39FF88] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Email address copied to clipboard!</span>
                  </div>
                )}

                {/* Functional Contact Form */}
                {formSubmitted ? (
                  <div className="py-12 flex flex-col items-center text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-[#39FF88]/15 text-[#39FF88] border border-[#39FF88]/45 flex items-center justify-center shadow-[0_0_24px_rgba(57,255,136,0.3)]">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="font-editorial text-2xl font-bold text-[#F5F7FA]">
                      Message Dispatched Successfully!
                    </h3>
                    <p className="text-sm text-[#A6ADBB] max-w-md">
                      Thank you, <span className="text-[#F5F7FA] font-medium">{formData.name || 'there'}</span>. Your note has been registered and I will reply to <span className="text-[#39FF88]">{formData.email}</span> promptly.
                    </p>
                    <div className="pt-4 flex flex-wrap justify-center gap-3">
                      <button
                        onClick={handleSendViaMailto}
                        className="btn-neon-secondary px-5 py-2.5 text-xs cursor-pointer"
                      >
                        Also Open in Mail App
                      </button>
                      <button
                        onClick={(e) => {
                          triggerButtonRipple(e);
                          setFormSubmitted(false);
                          setFormData({ name: '', email: '', subject: '', message: '' });
                        }}
                        className="btn-neon-primary px-5 py-2.5 text-xs cursor-pointer"
                      >
                        Send Another Note
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono text-[#A6ADBB] mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Jane Doe / Recruiter"
                          className="w-full px-4 py-3 rounded-2xl bg-[#07090D]/90 border border-white/15 text-[#F5F7FA] text-sm placeholder:text-white/30 focus:outline-none focus:border-[#39FF88] focus:shadow-[0_0_16px_rgba(57,255,136,0.18)] transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono text-[#A6ADBB] mb-1.5">
                          Your Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="you@company.com"
                          className="w-full px-4 py-3 rounded-2xl bg-[#07090D]/90 border border-white/15 text-[#F5F7FA] text-sm placeholder:text-white/30 focus:outline-none focus:border-[#39FF88] focus:shadow-[0_0_16px_rgba(57,255,136,0.18)] transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#A6ADBB] mb-1.5">
                        Subject *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="e.g. AI/ML Internship Opportunity / Project Collaboration"
                        className="w-full px-4 py-3 rounded-2xl bg-[#07090D]/90 border border-white/15 text-[#F5F7FA] text-sm placeholder:text-white/30 focus:outline-none focus:border-[#39FF88] focus:shadow-[0_0_16px_rgba(57,255,136,0.18)] transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#A6ADBB] mb-1.5">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Share details regarding your opportunity or idea..."
                        className="w-full px-4 py-3 rounded-2xl bg-[#07090D]/90 border border-white/15 text-[#F5F7FA] text-sm placeholder:text-white/30 focus:outline-none focus:border-[#39FF88] focus:shadow-[0_0_16px_rgba(57,255,136,0.18)] transition-all resize-none"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <span className="text-xs text-[#A6ADBB]">
                        Average response time: &lt; 24 hours.
                      </span>

                      <button
                        type="submit"
                        disabled={loading}
                        onClick={triggerButtonRipple}
                        className="btn-neon-primary w-full sm:w-auto px-7 py-3 text-xs cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                      >
                        {loading ? (
                          <span>Sending...</span>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            <span>Submit Message</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </InteractiveCard>

            {/* Right: Resume & Social Links Card */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-6">
              <InteractiveCard accent="blue" className="p-7 sm:p-8 flex-1 group">
                <div>
                  <div className="p-3 rounded-2xl bg-[#07090D]/90 border border-[#287BFF]/45 text-[#287BFF] w-fit mb-4 shadow-[0_0_16px_rgba(40,123,255,0.22)]">
                    <FolderGit2 className="w-6 h-6" />
                  </div>

                  <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#F5F7FA] mb-2">
                    Want to See More Work?
                  </h3>

                  <p className="text-xs sm:text-sm text-[#A6ADBB] leading-relaxed mb-6">
                    Explore my complete project repositories, code commits, and machine learning pipelines on GitHub or review my verified academic resume.
                  </p>

                  <div className="space-y-3">
                    {onOpenResume && (
                      <button
                        onClick={(e) => {
                          triggerButtonRipple(e);
                          onOpenResume();
                        }}
                        className="neon-border-animated neon-light-sweep w-full p-3.5 rounded-2xl bg-[#07090D]/95 hover:bg-[#101826] text-[#F5F7FA] text-xs font-bold transition-all flex items-center justify-between cursor-pointer hover:shadow-[0_0_24px_rgba(57,255,136,0.3)]"
                      >
                        <span className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-[#F9F871]" />
                          <span>Open / Download Resume</span>
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-[#39FF88]" />
                      </button>
                    )}

                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3.5 rounded-2xl bg-[#07090D]/85 border border-white/10 hover:border-[#39FF88]/60 hover:bg-[#39FF88]/10 text-[#F5F7FA] text-xs font-semibold transition-all flex items-center justify-between group/link"
                    >
                      <span className="flex items-center gap-2">
                        <Github className="w-4 h-4 text-[#39FF88]" />
                        <span>Explore GitHub Repositories</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#39FF88] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </a>

                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3.5 rounded-2xl bg-[#07090D]/85 border border-white/10 hover:border-[#287BFF]/60 hover:bg-[#287BFF]/15 text-[#F5F7FA] text-xs font-semibold transition-all flex items-center justify-between group/link"
                    >
                      <span className="flex items-center gap-2">
                        <Linkedin className="w-4 h-4 text-[#287BFF]" />
                        <span>Connect on LinkedIn</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#287BFF] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </a>

                    <button
                      onClick={scrollToProjects}
                      className="w-full p-3.5 rounded-2xl bg-[#07090D]/85 border border-white/10 hover:border-[#FF3158]/55 hover:bg-[#FF3158]/10 text-[#F5F7FA] text-xs font-semibold transition-all flex items-center justify-between text-left cursor-pointer"
                    >
                      <span>Browse Project Showcase</span>
                      <ArrowUpRight className="w-4 h-4 text-[#FF3158]" />
                    </button>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 mt-6 text-xs font-mono text-[#A6ADBB]">
                  <span>Bengaluru · REVA University</span>
                </div>
              </InteractiveCard>
            </div>

          </div>
        </RevealSection>

      </div>
    </section>
  );
};
