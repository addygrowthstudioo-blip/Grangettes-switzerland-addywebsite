// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ShieldCheck,
  Building2,
  Mail,
  ExternalLink,
  Search,
  CheckCircle,
  FileText,
  Lock,
  Globe,
  ChevronRight,
  Printer
} from 'lucide-react';
import { PRIVACY_POLICY_SECTIONS } from './PrivacyPolicyModal';

interface PrivacyPolicyPageProps {
  onBackToHome: () => void;
}

export default function PrivacyPolicyPage({ onBackToHome }: PrivacyPolicyPageProps) {
  const [activeSection, setActiveSection] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const filteredSections = PRIVACY_POLICY_SECTIONS.filter((sec) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      sec.title.toLowerCase().includes(q) ||
      sec.content.some((line) => line.toLowerCase().includes(q))
    );
  });

  const scrollToSection = (idx: number) => {
    setActiveSection(idx);
    const element = document.getElementById(`policy-section-${idx}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans selection:bg-amber-100 selection:text-amber-900 pt-20 pb-24">
      {/* Top Sticky Navigation Bar */}
      <div className="sticky top-16 z-30 bg-white/90 backdrop-blur-md border-b border-zinc-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans font-medium text-zinc-700 hover:text-black transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 text-zinc-500 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Store</span>
          </button>

          {/* Breadcrumb path */}
          <div className="hidden sm:flex items-center gap-2 text-xs font-sans text-zinc-500">
            <span onClick={onBackToHome} className="hover:text-zinc-900 cursor-pointer">Home</span>
            <ChevronRight className="w-3 h-3 text-zinc-400" />
            <span className="text-zinc-900 font-medium">Legal</span>
            <ChevronRight className="w-3 h-3 text-zinc-400" />
            <span className="text-zinc-900 font-medium">Privacy Policy</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans text-zinc-600 hover:text-black bg-zinc-100 hover:bg-zinc-200/80 rounded-xs transition-colors cursor-pointer"
              title="Print Privacy Policy"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Print</span>
            </button>
            <a
              href="https://grangettes.store/en/policies/privacy-policy"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans text-white bg-zinc-900 hover:bg-black rounded-xs transition-colors cursor-pointer"
            >
              <span>Original Source</span>
              <ExternalLink className="w-3 h-3 text-zinc-300" />
            </a>
          </div>
        </div>
      </div>

      {/* Hero Header Banner */}
      <section className="bg-zinc-900 text-white py-14 sm:py-20 relative overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-zinc-800/60 via-zinc-900 to-black pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-mono rounded-full uppercase tracking-widest">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
              <span>Official Swiss DPA & EU GDPR Statement</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-serif font-light text-white tracking-tight leading-tight">
              Privacy Policy & Data Transparency
            </h1>

            <p className="text-sm sm:text-base text-zinc-300 font-sans font-light leading-relaxed">
              Detailed breakdown of how personal information is acquired, safeguarded, processed, and maintained at Grangettes Switzerland Sàrl. Fetched directly from the official store policy.
            </p>

            {/* Entity metadata badging */}
            <div className="pt-4 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs font-sans text-zinc-400 border-t border-zinc-800/80">
              <span className="flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-amber-300/80" />
                Grangettes Switzerland Sàrl (Geneva, Switzerland)
              </span>
              <span className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-amber-300/80" />
                info@grangettes.store
              </span>
              <span className="flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-amber-300/80" />
                grangettes.store
              </span>
              <span className="text-zinc-500 font-mono">
                Updated: Nov 1, 2021
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Body with Sidebar Index & Search */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Sticky Navigation & Filter (4 cols) */}
          <aside className="lg:col-span-4 sticky top-36 space-y-6">
            {/* Search Input Box */}
            <div className="bg-white p-4 rounded-sm border border-zinc-200 shadow-xs space-y-3">
              <label className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold flex items-center justify-between">
                <span>Filter Policy</span>
                <span className="text-[10px] text-zinc-400 font-normal">{filteredSections.length} Sections</span>
              </label>

              <div className="relative">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search keywords (cookies, rights...)"
                  className="w-full pl-9 pr-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-xs focus:outline-none focus:border-zinc-900 focus:bg-white transition-colors"
                />
              </div>
            </div>

            {/* Section Index List */}
            <div className="bg-white rounded-sm border border-zinc-200 shadow-xs overflow-hidden">
              <div className="px-4 py-3 bg-zinc-50 border-b border-zinc-200/80 flex items-center justify-between">
                <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-700 font-semibold">
                  Table of Contents
                </h3>
                <span className="text-[10px] font-mono text-zinc-400">20 Topics</span>
              </div>

              <div className="p-2 max-h-[60vh] overflow-y-auto space-y-1 divide-y divide-zinc-100/60" data-lenis-prevent>
                {filteredSections.length === 0 ? (
                  <p className="p-4 text-xs text-zinc-400 text-center font-sans">
                    No matching policy sections found for "{searchQuery}".
                  </p>
                ) : (
                  filteredSections.map((sec) => {
                    const originalIdx = PRIVACY_POLICY_SECTIONS.findIndex(
                      (s) => s.title === sec.title
                    );
                    const isActive = activeSection === originalIdx;

                    return (
                      <button
                        key={originalIdx}
                        onClick={() => scrollToSection(originalIdx)}
                        className={`w-full text-left px-3 py-2.5 rounded-xs text-xs font-sans transition-all flex items-start gap-2 cursor-pointer ${
                          isActive
                            ? 'bg-zinc-900 text-white font-medium shadow-xs'
                            : 'text-zinc-700 hover:bg-zinc-100/80 hover:text-black'
                        }`}
                      >
                        <span className={`text-[10px] font-mono mt-0.5 ${isActive ? 'text-amber-300' : 'text-zinc-400'}`}>
                          #{originalIdx + 1}
                        </span>
                        <span className="flex-1 line-clamp-2 leading-tight">
                          {sec.title}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Guarantee Callout Box */}
            <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-sm space-y-2">
              <div className="flex items-center gap-2 text-amber-900 font-serif text-sm font-semibold">
                <Lock className="w-4 h-4 text-amber-700" />
                <span>Zero Compromise Security</span>
              </div>
              <p className="text-xs text-zinc-600 font-sans leading-relaxed">
                Your data is processed exclusively under Swiss DPA regulations and ISO-certified Swiss server infrastructure in Bussigny, Geneva.
              </p>
            </div>
          </aside>

          {/* Right Main Policy Content Area (8 cols) */}
          <article className="lg:col-span-8 bg-white p-6 sm:p-10 rounded-sm border border-zinc-200 shadow-sm space-y-12">
            {filteredSections.map((sec) => {
              const originalIdx = PRIVACY_POLICY_SECTIONS.findIndex(
                (s) => s.title === sec.title
              );

              return (
                <section
                  key={originalIdx}
                  id={`policy-section-${originalIdx}`}
                  className="space-y-4 pb-10 border-b border-zinc-200/80 last:border-0 scroll-mt-44"
                >
                  <div className="flex items-center justify-between gap-4 pb-2 border-b border-zinc-100">
                    <h2 className="text-lg sm:text-xl font-serif font-medium text-zinc-950 flex items-center gap-2.5">
                      <span className="px-2 py-0.5 bg-zinc-100 text-zinc-600 text-xs font-mono rounded-xs border border-zinc-200">
                        Section #{originalIdx + 1}
                      </span>
                      <span>{sec.title}</span>
                    </h2>
                  </div>

                  <div className="space-y-3 text-sm text-zinc-700 font-sans leading-relaxed">
                    {sec.content.map((p, pIdx) => {
                      if (p.startsWith('• ')) {
                        return (
                          <div key={pIdx} className="flex items-start gap-2.5 pl-3 py-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-zinc-900 mt-2 shrink-0" />
                            <p className="text-zinc-800 font-medium">
                              {p.replace('• ', '')}
                            </p>
                          </div>
                        );
                      }
                      return (
                        <p key={pIdx} className="text-zinc-700 font-normal leading-relaxed">
                          {p}
                        </p>
                      );
                    })}
                  </div>
                </section>
              );
            })}

            {/* Bottom Navigation & Return Action */}
            <div className="pt-8 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-serif text-zinc-900 font-semibold">
                  Grangettes Switzerland Sàrl
                </p>
                <p className="text-xs text-zinc-500 font-sans">
                  Chemin des Verjus 119A, 1228 Plan-les-Ouates, Geneva, Switzerland
                </p>
              </div>

              <button
                onClick={onBackToHome}
                className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-900 hover:bg-black text-white text-xs font-sans font-medium uppercase tracking-wider rounded-xs transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to Shopping</span>
              </button>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
}
