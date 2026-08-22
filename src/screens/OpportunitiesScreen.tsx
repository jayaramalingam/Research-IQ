import React, { useState } from 'react';
import {
  Lightbulb,
  Sparkles,
  ArrowRight,
  TrendingUp,
  FlaskConical,
  Zap,
  Target,
  CheckCircle2
} from 'lucide-react';
import { ResearchOpportunity, NavTab } from '../types';
import { DEMO_OPPORTUNITIES } from '../data/demoData';

interface OpportunitiesScreenProps {
  onNavigate: (tab: NavTab) => void;
  onSelectPaper: (paperId: string) => void;
}

export const OpportunitiesScreen: React.FC<OpportunitiesScreenProps> = ({
  onNavigate,
  onSelectPaper
}) => {
  const [selectedOppId, setSelectedOppId] = useState<string>(DEMO_OPPORTUNITIES[0].id);
  const selectedOpp = DEMO_OPPORTUNITIES.find((o) => o.id === selectedOppId) || DEMO_OPPORTUNITIES[0];

  return (
    <div className="space-y-8 animate-in fade-in duration-300 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B] uppercase tracking-wider">
            <Lightbulb className="w-4 h-4" /> Frontier Discovery Engine
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Research Opportunity Matrix
          </h2>
          <p className="text-xs sm:text-sm text-stone-400">
            Cross-referencing missing methodological intersections, high-impact voids, and feasibility scores.
          </p>
        </div>

        <button
          onClick={() => onNavigate('test-idea')}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#B45309] to-[#F59E0B] hover:brightness-110 text-[#0C0B0A] font-mono text-xs font-bold flex items-center gap-1.5 shadow-[0_0_12px_rgba(245,158,11,0.4)] transition-all"
        >
          <FlaskConical className="w-3.5 h-3.5" />
          <span>Test Your Own Hypothesis</span>
        </button>
      </div>

      {/* Signature 2D Opportunity Matrix */}
      <div className="glass-card p-6 rounded-2xl border-[1.5px] border-white/[0.14] space-y-4 shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-mono text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#F59E0B]" /> 2D Opportunity Landscape
            </h3>
            <p className="text-xs text-stone-400">
              X-axis: Literature Coverage (Saturation) · Y-axis: Opportunity Potential (Impact)
            </p>
          </div>
          <span className="font-mono text-xs text-[#F59E0B]">Click bubble to inspect hypothesis</span>
        </div>

        {/* 2D Chart Canvas with Quadrants */}
        <div className="relative h-80 w-full bg-[#0C0B0A]/90 rounded-xl border border-white/10 overflow-hidden p-6">
          {/* Quadrant Dividers */}
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/10" />
          <div className="absolute top-0 left-1/2 w-[1px] h-full bg-white/10" />

          {/* Quadrant Labels */}
          <span className="absolute top-3 left-4 font-mono text-[10px] text-[#F59E0B] uppercase tracking-widest font-bold">
            ★ High Opportunity / Low Coverage (Underexplored Frontier)
          </span>
          <span className="absolute top-3 right-4 font-mono text-[10px] text-[#C2410C] uppercase tracking-widest font-bold">
            Emerging & Accelerating
          </span>
          <span className="absolute bottom-3 left-4 font-mono text-[10px] text-stone-500 uppercase tracking-widest font-bold">
            Niche / Unproven
          </span>
          <span className="absolute bottom-3 right-4 font-mono text-[10px] text-stone-500 uppercase tracking-widest font-bold">
            Established & Saturated
          </span>

          {/* Opportunity Bubbles */}
          {DEMO_OPPORTUNITIES.map((opp) => {
            const isSelected = selectedOppId === opp.id;
            return (
              <div
                key={opp.id}
                onClick={() => setSelectedOppId(opp.id)}
                className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 cursor-pointer transition-all duration-200 z-10 group ${
                  isSelected ? 'scale-110' : 'hover:scale-105'
                }`}
                style={{
                  left: `${opp.coverageScore}%`,
                  top: `${100 - opp.opportunityScore}%`
                }}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-[10px] font-bold transition-all ${
                    opp.potentialImpact === 'Transformative'
                      ? 'bg-[#F59E0B] text-[#0C0B0A] shadow-[0_0_14px_#F59E0B]'
                      : 'bg-[#C2410C] text-white shadow-[0_0_14px_#C2410C]'
                  } ${isSelected ? 'ring-4 ring-white' : ''}`}
                >
                  #{opp.number}
                </div>

                <span className="font-mono text-[11px] px-2 py-0.5 rounded-lg bg-[#0C0B0A]/90 text-white border border-white/15 group-hover:border-[#F59E0B] whitespace-nowrap shadow-md">
                  {opp.title.slice(0, 24)}...
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Opportunity Deep Dive & Missing Combination Details */}
      <div className="glass-card p-6 sm:p-7 rounded-2xl space-y-5 border-l-4 border-l-[#F59E0B] border-y border-r border-white/[0.14] shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-bold text-[#F59E0B] uppercase tracking-wider">
              OPPORTUNITY #{selectedOpp.number} • {selectedOpp.difficulty} DIFFICULTY
            </span>
            <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono bg-[#F59E0B]/20 text-[#FDE047] border border-[#F59E0B]/30 font-bold">
              Potential: {selectedOpp.potentialImpact}
            </span>
          </div>

          <span className="font-mono text-xs text-stone-400">
            Quadrant: <strong className="text-[#F59E0B]">{selectedOpp.quadrant}</strong>
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white">
          {selectedOpp.title}
        </h3>

        {/* Missing Combination Formula Box */}
        <div className="bg-white/[0.04] p-4 rounded-xl border border-white/10 space-y-1.5 font-mono text-xs">
          <span className="text-[#F59E0B] font-bold uppercase tracking-wider">
            Unexplored Methodological Intersections:
          </span>
          <div className="flex flex-wrap gap-2 pt-1">
            {selectedOpp.missingCombination.map((comb, idx) => (
              <span key={idx} className="px-3 py-1 rounded-lg bg-[#F59E0B]/15 text-[#FDE047] border border-[#F59E0B]/30">
                + {comb}
              </span>
            ))}
          </div>
        </div>

        {/* Why it emerged */}
        <div className="space-y-1">
          <span className="font-mono text-xs text-stone-400 uppercase tracking-wider font-bold">
            Root Literature Catalyst:
          </span>
          <p className="text-xs sm:text-sm font-sans text-stone-200 leading-relaxed">
            {selectedOpp.whyItEmerged}
          </p>
        </div>

        {/* Research Direction */}
        <div className="space-y-1.5 pt-1">
          <span className="font-mono text-xs text-[#F59E0B] font-bold uppercase tracking-wider">
            Draft Experimental Research Direction:
          </span>
          <p className="text-xs sm:text-sm font-sans text-stone-200 leading-relaxed">
            {selectedOpp.researchDirection}
          </p>
        </div>

        {/* Action to Test This Idea */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={() => onNavigate('test-idea')}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#B45309] to-[#F59E0B] hover:brightness-110 text-[#0C0B0A] font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-[0_0_16px_rgba(245,158,11,0.4)] transition-all active:scale-95"
          >
            <FlaskConical className="w-4 h-4" />
            <span>Load into Hypothesis Tester</span>
          </button>
        </div>
      </div>
    </div>
  );
};
