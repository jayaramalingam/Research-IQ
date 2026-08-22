import React, { useState } from 'react';
import {
  Target,
  Sparkles,
  ChevronRight,
  X,
  FileText,
  AlertTriangle,
  Quote,
  Lightbulb,
  ArrowRight
} from 'lucide-react';
import { ResearchGap, NavTab } from '../types';
import { DEMO_GAPS } from '../data/demoData';

interface GapsScreenProps {
  onNavigate: (tab: NavTab) => void;
  onSelectPaper: (paperId: string) => void;
}

export const GapsScreen: React.FC<GapsScreenProps> = ({
  onNavigate,
  onSelectPaper
}) => {
  const [selectedGap, setSelectedGap] = useState<ResearchGap | null>(DEMO_GAPS[0]);

  return (
    <div className="space-y-6 animate-in fade-in duration-300 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B] uppercase tracking-wider">
            <Target className="w-4 h-4" /> Underexplored Signals
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Where the literature becomes quiet
          </h2>
          <p className="text-xs sm:text-sm text-stone-400">
            Potentially underexplored areas and methodological blind spots identified across 147 analyzed papers.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('opportunities')}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#B45309] to-[#F59E0B] hover:brightness-110 text-[#0C0B0A] font-mono text-xs font-bold flex items-center gap-1.5 shadow-[0_0_12px_rgba(245,158,11,0.4)] transition-all"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>Opportunity Matrix</span>
          </button>
        </div>
      </div>

      {/* Disciplinary Notice Banner */}
      <div className="glass-card p-4 rounded-xl border border-[#F59E0B]/30 flex items-start gap-3 text-xs text-stone-300">
        <Sparkles className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
        <p className="font-sans leading-relaxed">
          <strong className="text-white">Empirical Provenance:</strong> Gaps represent frequency signals in extracted limitation sections across the current dataset, not definitive physical impossibility bounds.
        </p>
      </div>

      {/* Main Grid: Left Gaps Cards List, Right Dynamic Evidence Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Gap Cards */}
        <div className="lg:col-span-7 space-y-4">
          {DEMO_GAPS.map((gap) => {
            const isSelected = selectedGap?.id === gap.id;

            return (
              <div
                key={gap.id}
                onClick={() => setSelectedGap(gap)}
                className={`glass-card p-5 sm:p-6 rounded-2xl cursor-pointer transition-all duration-200 space-y-3 relative overflow-hidden group border-[1.5px] ${
                  isSelected
                    ? 'border-[#F59E0B] bg-white/[0.12] shadow-[0_0_24px_rgba(245,158,11,0.3)]'
                    : 'border-white/[0.15] hover:border-white/30'
                }`}
              >
                {/* Header: Number & Status */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#F59E0B] uppercase tracking-wider">
                      Potential Gap #{gap.number}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono bg-[#F59E0B]/15 text-[#FDE047] border border-[#F59E0B]/30">
                      {gap.status}
                    </span>
                  </div>

                  <span className="font-mono text-xs text-[#F59E0B]">
                    Confidence: <strong>{gap.confidence}</strong>
                  </span>
                </div>

                {/* Gap Title */}
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#F59E0B] transition-colors leading-snug">
                  {gap.title}
                </h3>

                {/* Evidence Line */}
                <div className="bg-white/[0.04] p-2.5 rounded-lg border border-white/10 font-mono text-xs text-[#FDE047] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
                  <span>{gap.evidenceLine}</span>
                </div>

                {/* Why It Matters */}
                <p className="font-sans text-xs sm:text-sm text-stone-300 leading-relaxed">
                  {gap.whyItMatters}
                </p>

                {/* Associated Papers & Drawer Trigger */}
                <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs font-mono">
                  <div className="flex items-center gap-1.5 text-stone-400">
                    <span>Cited in:</span>
                    {gap.relatedPaperIds.map((pid) => (
                      <span key={pid} className="px-2 py-0.5 rounded-md bg-white/[0.06] text-[#F59E0B] font-bold border border-white/10">
                        {pid}
                      </span>
                    ))}
                  </div>

                  <span className="text-[#F59E0B] group-hover:translate-x-1 transition-transform flex items-center gap-1 font-bold">
                    <span>Inspect Evidence</span>
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Evidence Drawer */}
        <div className="lg:col-span-5">
          {selectedGap ? (
            <div className="glass-card p-6 rounded-2xl border-[1.5px] border-[#F59E0B]/40 shadow-2xl space-y-5 sticky top-20 backdrop-blur-[28px]">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Quote className="w-4 h-4 text-[#F59E0B]" />
                  <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                    Evidence Drawer — Gap #{selectedGap.number}
                  </h4>
                </div>
                <span className="font-mono text-[10px] text-[#F59E0B]">Verified Extraction</span>
              </div>

              <div className="space-y-1">
                <h3 className="font-bold text-sm text-white">{selectedGap.title}</h3>
                <p className="font-mono text-xs text-[#F59E0B]">{selectedGap.evidenceLine}</p>
              </div>

              {/* Supporting Papers with limitation mentions */}
              <div className="space-y-2.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-stone-400 font-bold">
                  Stated Limitations in Literature
                </span>
                <div className="space-y-2">
                  {selectedGap.supportingPapers.map((sp, idx) => (
                    <div
                      key={idx}
                      onClick={() => onSelectPaper(sp.paperId === 'P04' ? 'paper-04' : sp.paperId === 'P06' ? 'paper-06' : 'paper-01')}
                      className="bg-white/[0.04] hover:bg-white/[0.08] p-3 rounded-xl border border-white/10 cursor-pointer transition-colors space-y-1"
                    >
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span className="text-[#F59E0B] font-bold">{sp.paperId}</span>
                        <span className="text-stone-300 hover:text-[#F59E0B] hover:underline">Read Paper →</span>
                      </div>
                      <p className="font-sans text-xs font-medium text-white line-clamp-1">{sp.title}</p>
                      <blockquote className="text-[11px] italic text-stone-300 border-l border-white/20 pl-2 font-sans">
                        "{sp.limitationMentioned}"
                      </blockquote>
                    </div>
                  ))}
                </div>
              </div>

              {/* Extracted Excerpts */}
              <div className="space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-stone-400 font-bold">
                  Verbatim Excerpts
                </span>
                <div className="space-y-1.5 font-mono text-[11px] text-stone-300">
                  {selectedGap.extractedExcerpts.map((exc, idx) => (
                    <div key={idx} className="bg-white/[0.03] p-2.5 rounded-lg border border-white/5">
                      {exc}
                    </div>
                  ))}
                </div>
              </div>

              {/* Opportunity Conversion Action */}
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('opportunities')}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#B45309] to-[#F59E0B] hover:brightness-110 text-[#0C0B0A] font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_14px_rgba(245,158,11,0.4)] active:scale-95"
                >
                  <Lightbulb className="w-4 h-4" />
                  <span>Formulate Research Opportunity</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="glass-card p-8 text-center text-stone-400 font-mono text-xs">
              Select a potential gap card to inspect extracted evidence and citation coordinates.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
