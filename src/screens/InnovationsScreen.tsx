import React, { useState } from 'react';
import {
  Flame,
  Sparkles,
  Calendar,
  Layers,
  ArrowRight,
  BookOpen,
  Filter,
  CheckCircle2
} from 'lucide-react';
import { InnovationMilestone, NavTab } from '../types';
import { DEMO_INNOVATIONS } from '../data/demoData';

interface InnovationsScreenProps {
  onNavigate: (tab: NavTab) => void;
  onSelectPaper: (paperId: string) => void;
}

export const InnovationsScreen: React.FC<InnovationsScreenProps> = ({
  onNavigate,
  onSelectPaper
}) => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Emerging' | 'Rapidly growing' | 'Established' | 'Declining'>('All');

  const filteredInnovations = DEMO_INNOVATIONS.filter((inno) => {
    if (activeFilter === 'All') return true;
    return inno.status === activeFilter;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B] uppercase tracking-wider">
            <Flame className="w-4 h-4" /> Methodological Breakthroughs
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            What is new in the literature?
          </h2>
          <p className="text-xs sm:text-sm text-stone-400">
            Chronological milestones, novel architectures, and paradigm shifts tracked across the research domain.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {(['All', 'Emerging', 'Rapidly growing', 'Established', 'Declining'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setActiveFilter(status)}
              className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all ${
                activeFilter === status
                  ? 'bg-gradient-to-r from-[#B45309] to-[#F59E0B] text-[#0C0B0A] font-bold shadow-[0_0_12px_rgba(245,158,11,0.4)]'
                  : 'bg-white/[0.05] hover:bg-white/[0.1] text-stone-300 border border-white/10'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Milestone Cards Timeline Grid */}
      <div className="space-y-4">
        {filteredInnovations.map((item) => {
          const getBadgeColor = (st: string) => {
            if (st === 'Emerging') return 'bg-[#F59E0B]/20 text-[#FDE047] border-[#F59E0B]/40';
            if (st === 'Rapidly growing') return 'bg-[#C2410C]/20 text-[#FDBA74] border-[#C2410C]/40';
            if (st === 'Established') return 'bg-[#B45309]/20 text-[#FDE047] border-[#B45309]/40';
            return 'bg-white/10 text-stone-400 border-white/10';
          };

          return (
            <div
              key={item.id}
              className="glass-card p-5 sm:p-6 rounded-2xl space-y-3 relative overflow-hidden group hover:border-[#F59E0B]/40 border-[1.5px] border-white/[0.14] transition-all shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xl font-bold text-white">
                    {item.year}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase font-bold border ${getBadgeColor(item.status)}`}>
                    {item.status}
                  </span>
                </div>

                <span className="font-mono text-xs text-stone-400">
                  {item.adoptingPapersCount} adopting papers in set
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#F59E0B] transition-colors">
                {item.technology}
              </h3>

              <div className="bg-white/[0.04] p-3 rounded-xl border border-white/10 font-mono text-xs text-stone-300">
                <span className="text-[#F59E0B] font-bold">First Observed:</span> {item.firstObserved}
              </div>

              <p className="text-xs sm:text-sm font-sans text-stone-200 leading-relaxed">
                {item.significance}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-white/10 font-mono text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-stone-400">Key Papers:</span>
                  {item.keyPaperIds.map((pid) => (
                    <button
                      key={pid}
                      onClick={() => onSelectPaper(pid === 'P04' ? 'paper-04' : pid === 'P05' ? 'paper-05' : pid === 'P06' ? 'paper-06' : 'paper-01')}
                      className="px-2.5 py-0.5 rounded-md bg-white/[0.06] hover:bg-[#F59E0B]/20 text-[#F59E0B] font-bold transition-colors border border-white/10"
                    >
                      {pid}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => onNavigate('map')}
                  className="text-[#F59E0B] hover:underline flex items-center gap-1 font-bold"
                >
                  <span>Locate in Map</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
