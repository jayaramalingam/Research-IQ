import React from 'react';
import {
  Scale,
  Sparkles,
  FileCheck,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { ContradictionItem, NavTab } from '../types';
import { DEMO_CONTRADICTIONS } from '../data/demoData';

interface ContradictionsScreenProps {
  onNavigate: (tab: NavTab) => void;
  onSelectPaper: (paperId: string) => void;
}

export const ContradictionsScreen: React.FC<ContradictionsScreenProps> = ({
  onNavigate,
  onSelectPaper
}) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-300 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B] uppercase tracking-wider">
            <Scale className="w-4 h-4" /> Literature Disagreements
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Where papers disagree
          </h2>
          <p className="text-xs sm:text-sm text-stone-400">
            Empirical divergences, conflicting benchmark findings, and contextual methodology reconciliations.
          </p>
        </div>

        <button
          onClick={() => onNavigate('literature-review')}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#B45309] to-[#F59E0B] hover:brightness-110 text-[#0C0B0A] font-mono text-xs font-bold flex items-center gap-1.5 shadow-[0_0_12px_rgba(245,158,11,0.4)] transition-all"
        >
          <FileCheck className="w-3.5 h-3.5" />
          <span>Insert into Literature Review</span>
        </button>
      </div>

      {/* Contradiction Cards */}
      <div className="space-y-6">
        {DEMO_CONTRADICTIONS.map((c) => (
          <div
            key={c.id}
            className="glass-card p-6 sm:p-7 rounded-2xl space-y-5 border-[1.5px] border-white/[0.14] shadow-2xl relative overflow-hidden"
          >
            {/* Title & Domain */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="space-y-1">
                <span className="font-mono text-xs text-[#F59E0B] uppercase tracking-wider font-bold">
                  {c.domain}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {c.question}
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#F87171]/15 text-[#F87171] border border-[#F87171]/30 font-mono text-xs whitespace-nowrap">
                {c.severity}
              </span>
            </div>

            {/* Side-by-Side Paper Findings Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {c.paperFindings.map((finding, idx) => (
                <div
                  key={idx}
                  className={`bg-white/[0.04] p-4 rounded-xl border-l-4 space-y-2 border-y border-r border-white/10 ${
                    idx === 0 ? 'border-l-[#C2410C]' : 'border-l-[#F59E0B]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className={`font-bold uppercase tracking-wider ${idx === 0 ? 'text-[#C2410C]' : 'text-[#F59E0B]'}`}>
                      Position {idx === 0 ? 'A' : 'B'} ({finding.paperId})
                    </span>
                    <button
                      onClick={() => onSelectPaper(finding.paperId === 'P04' ? 'paper-04' : finding.paperId === 'P06' ? 'paper-06' : 'paper-02')}
                      className="text-[#F59E0B] hover:underline text-[11px]"
                    >
                      View paper →
                    </button>
                  </div>
                  <p className="font-sans text-xs sm:text-sm font-semibold text-white">
                    "{finding.finding}"
                  </p>
                  <div className="font-mono text-[11px] text-stone-400 pt-1 border-t border-white/5">
                    <strong className="text-stone-300">Conditions:</strong> {finding.conditions}
                  </div>
                </div>
              ))}
            </div>

            {/* ResearchIQ Balanced Reconciliation */}
            <div className="bg-white/[0.05] border border-[#F59E0B]/30 p-4 rounded-xl space-y-2 font-sans text-xs">
              <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B] font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-[#F59E0B]" /> ResearchIQ Balanced Reconciliation
              </div>
              <p className="text-stone-200 leading-relaxed">
                {c.reconciliation}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
