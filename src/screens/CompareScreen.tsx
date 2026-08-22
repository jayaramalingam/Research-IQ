import React, { useState } from 'react';
import {
  GitCompare,
  Sparkles,
  CheckCircle2,
  Download,
  Plus,
  X,
  FileCheck,
  ArrowRight,
  Zap,
  Layers,
  ArrowLeft
} from 'lucide-react';
import { Paper, NavTab } from '../types';
import { DEMO_PAPERS } from '../data/demoData';

interface CompareScreenProps {
  initialSelectedIds?: string[];
  onNavigate: (tab: NavTab) => void;
  onSelectPaper: (paperId: string) => void;
}

const COMPARISON_FIELDS = [
  { key: 'problem', label: 'Research Problem' },
  { key: 'methodology', label: 'Methodology' },
  { key: 'dataset', label: 'Dataset / Benchmark' },
  { key: 'datasetSize', label: 'Data Size' },
  { key: 'evaluationMetric', label: 'Evaluation Metric' },
  { key: 'bestResult', label: 'Best Result', highlight: true },
  { key: 'advantages', label: 'Key Advantages' },
  { key: 'limitations', label: 'Stated Limitations', highlight: true },
  { key: 'innovations', label: 'Core Innovation' },
  { key: 'futureWork', label: 'Future Directions' },
  { key: 'year', label: 'Year & Venue' }
];

export const CompareScreen: React.FC<CompareScreenProps> = ({
  initialSelectedIds = ['paper-01', 'paper-04', 'paper-06'],
  onNavigate,
  onSelectPaper
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>(
    initialSelectedIds.length > 0 ? initialSelectedIds : ['paper-01', 'paper-04', 'paper-06']
  );

  const selectedPapers = DEMO_PAPERS.filter((p) => selectedIds.includes(p.id));
  const displayPapers = selectedPapers.length > 0 ? selectedPapers : [DEMO_PAPERS[0], DEMO_PAPERS[3], DEMO_PAPERS[5]];

  const removePaper = (id: string) => {
    if (selectedIds.length > 1) {
      setSelectedIds(selectedIds.filter((p) => p !== id));
    }
  };

  const addPaper = (id: string) => {
    if (!selectedIds.includes(id) && selectedIds.length < 6) {
      setSelectedIds([...selectedIds, id]);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B] uppercase tracking-wider">
            <GitCompare className="w-4 h-4" /> Multi-Paper Synthesis
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Compare research
          </h2>
          <p className="text-xs sm:text-sm text-stone-400">
            Move from individual papers to the structural relationships and trade-offs between them.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('literature-review')}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#B45309] to-[#F59E0B] hover:brightness-110 text-[#0C0B0A] font-mono text-xs font-bold flex items-center gap-1.5 shadow-[0_0_14px_rgba(245,158,11,0.4)] transition-all"
          >
            <FileCheck className="w-3.5 h-3.5" />
            <span>Generate Synthesis Review</span>
          </button>
        </div>
      </div>

      {/* Top Synthesis Insight Panel */}
      <div className="glass-card p-5 sm:p-6 space-y-3 border-l-4 border-[#F59E0B] shadow-xl relative overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B] font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-[#F59E0B]" /> ResearchIQ Cross-Paper Synthesis
          </div>
          <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-[#F59E0B]/20 text-[#FDE047] border border-[#F59E0B]/30">
            Confidence: 96%
          </span>
        </div>

        <p className="font-sans text-sm text-stone-200 leading-relaxed">
          While <strong className="text-white">P01</strong> established the theoretical self-attention baseline, <strong className="text-white">P04 (HyperSort-ViT)</strong> adapts it for real-time spatial-spectral sorting on edge GPUs (sub-8ms latency). In contrast, <strong className="text-white">P06 (BinNet-Tiny)</strong> demonstrates that sub-50mW MCU deployments require integer-quantized convolutions rather than heavy attention matrices. 
          The principal trade-off across this set is <em className="text-[#FDE047]">spectral fidelity and conveyor speed vs. microchip power and cost</em>.
        </p>

        <div className="flex items-center gap-2 font-mono text-xs text-stone-400 pt-1 flex-wrap">
          <span className="text-[#F59E0B] font-bold">Referenced:</span>
          {displayPapers.map((p) => (
            <span key={p.id} className="px-2 py-0.5 rounded-lg bg-white/[0.06] text-white border border-white/10">
              {p.displayId} ({p.year})
            </span>
          ))}
        </div>
      </div>

      {/* Selected Papers Selector Bar */}
      <div className="flex items-center gap-2 flex-wrap bg-white/[0.04] p-3.5 rounded-xl border border-white/10">
        <span className="font-mono text-xs text-stone-400">Comparing:</span>
        {displayPapers.map((p) => (
          <div
            key={p.id}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.08] border border-white/15 text-xs font-mono text-white"
          >
            <span className="font-bold text-[#F59E0B]">{p.displayId}:</span>
            <span className="truncate max-w-[140px] sm:max-w-[200px]">{p.title}</span>
            {displayPapers.length > 1 && (
              <button
                onClick={() => removePaper(p.id)}
                className="text-stone-400 hover:text-[#F87171] ml-1 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ))}

        {DEMO_PAPERS.filter((p) => !selectedIds.includes(p.id)).length > 0 && (
          <div className="flex items-center gap-1.5 ml-auto">
            <span className="font-mono text-xs text-stone-400">Add paper:</span>
            {DEMO_PAPERS.filter((p) => !selectedIds.includes(p.id))
              .slice(0, 2)
              .map((p) => (
                <button
                  key={p.id}
                  onClick={() => addPaper(p.id)}
                  className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-[#F59E0B] hover:border-[#F59E0B]/50 transition-all"
                >
                  + {p.displayId}
                </button>
              ))}
          </div>
        )}
      </div>

      {/* Horizontally Scrollable Multi-Paper Matrix Table */}
      <div className="glass-card rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-white/[0.04] border-b border-white/15 font-mono">
                <th className="p-4 w-44 font-bold text-stone-400 uppercase tracking-wider sticky left-0 bg-[#0C0B0A]/95 z-20 backdrop-blur-md">
                  Criteria
                </th>
                {displayPapers.map((paper) => (
                  <th
                    key={paper.id}
                    className="p-4 w-72 text-white font-semibold border-l border-white/10"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded-md bg-[#F59E0B]/20 text-[#FDE047] font-bold text-[10px] border border-[#F59E0B]/30">
                          {paper.displayId}
                        </span>
                        <button
                          onClick={() => onSelectPaper(paper.id)}
                          className="text-[#F59E0B] hover:underline text-[11px]"
                        >
                          View →
                        </button>
                      </div>
                      <p className="font-sans text-xs font-bold text-white line-clamp-2">
                        {paper.title}
                      </p>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-white/10 font-sans">
              {/* Problem */}
              <tr className="hover:bg-white/[0.02] transition-colors">
                <td className="p-4 font-mono font-bold text-stone-400 sticky left-0 bg-[#0C0B0A]/90 backdrop-blur-md z-10">
                  Research Problem
                </td>
                {displayPapers.map((p) => (
                  <td key={p.id} className="p-4 text-stone-200 border-l border-white/10 leading-relaxed">
                    {p.interpretation.problem}
                  </td>
                ))}
              </tr>

              {/* Methodology */}
              <tr className="hover:bg-white/[0.02] transition-colors">
                <td className="p-4 font-mono font-bold text-stone-400 sticky left-0 bg-[#0C0B0A]/90 backdrop-blur-md z-10">
                  Methodology
                </td>
                {displayPapers.map((p) => (
                  <td key={p.id} className="p-4 text-white border-l border-white/10 font-medium">
                    {p.methodology}
                  </td>
                ))}
              </tr>

              {/* Dataset & Size */}
              <tr className="hover:bg-white/[0.02] transition-colors">
                <td className="p-4 font-mono font-bold text-stone-400 sticky left-0 bg-[#0C0B0A]/90 backdrop-blur-md z-10">
                  Dataset & Scale
                </td>
                {displayPapers.map((p) => (
                  <td key={p.id} className="p-4 text-white border-l border-white/10">
                    <p className="font-semibold text-[#F59E0B]">{p.dataset}</p>
                    <span className="font-mono text-[11px] text-stone-400">{p.datasetSize}</span>
                  </td>
                ))}
              </tr>

              {/* Best Result (Highlighted) */}
              <tr className="bg-[#F59E0B]/5 hover:bg-[#F59E0B]/10 transition-colors">
                <td className="p-4 font-mono font-bold text-[#F59E0B] sticky left-0 bg-[#0C0B0A]/95 backdrop-blur-md z-10 border-l-2 border-[#F59E0B]">
                  Best Empirical Result
                </td>
                {displayPapers.map((p) => (
                  <td key={p.id} className="p-4 text-white border-l border-white/10 font-mono font-bold text-[#F59E0B]">
                    {p.bestResult}
                  </td>
                ))}
              </tr>

              {/* Advantages */}
              <tr className="hover:bg-white/[0.02] transition-colors">
                <td className="p-4 font-mono font-bold text-stone-400 sticky left-0 bg-[#0C0B0A]/90 backdrop-blur-md z-10">
                  Key Advantages
                </td>
                {displayPapers.map((p) => (
                  <td key={p.id} className="p-4 text-stone-200 border-l border-white/10">
                    <ul className="space-y-1">
                      {p.advantages.map((adv, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-[11px]">
                          <span className="text-[#F59E0B] font-bold">✓</span>
                          <span>{adv}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>

              {/* Limitations (Highlighted) */}
              <tr className="bg-[#F87171]/5 hover:bg-[#F87171]/10 transition-colors">
                <td className="p-4 font-mono font-bold text-[#F87171] sticky left-0 bg-[#0C0B0A]/95 backdrop-blur-md z-10 border-l-2 border-[#F87171]">
                  Stated Limitations
                </td>
                {displayPapers.map((p) => (
                  <td key={p.id} className="p-4 text-stone-300 border-l border-white/10">
                    <ul className="space-y-1">
                      {p.limitations.map((lim, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-[11px]">
                          <span className="text-[#F87171] font-bold">•</span>
                          <span>{lim}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>

              {/* Year & Citations */}
              <tr className="hover:bg-white/[0.02] transition-colors font-mono">
                <td className="p-4 font-bold text-stone-400 sticky left-0 bg-[#0C0B0A]/90 backdrop-blur-md z-10">
                  Year & Citations
                </td>
                {displayPapers.map((p) => (
                  <td key={p.id} className="p-4 text-stone-300 border-l border-white/10">
                    <span>{p.year}</span> • <span className="text-[#C2410C]">{p.citations} citations</span>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
