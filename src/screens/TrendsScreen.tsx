import React, { useState } from 'react';
import {
  TrendingUp,
  Sparkles,
  BarChart3,
  Calendar,
  Layers,
  Cpu,
  ArrowRight,
  Flame,
  Zap,
  ChevronRight
} from 'lucide-react';
import { NavTab } from '../types';

interface TrendsScreenProps {
  onNavigate: (tab: NavTab) => void;
  onSelectPaper: (paperId: string) => void;
}

const EVOLUTION_RIBBON = [
  {
    year: 2021,
    dominantMethod: 'Supervised 2D ResNet / MobileNet CNNs',
    emergingMethod: 'Early Vision Transformers (ViT) on synthetic flaking',
    notablePaper: 'P01: Attention Is All You Need (Transfer to Vision)',
    topicShift: 'Transitioning from manual color thresholding to deep spatial CNNs',
    color: '#908fa0'
  },
  {
    year: 2022,
    dominantMethod: 'NIR Line-Scan Hyperspectral with Shallow Encoders',
    emergingMethod: 'Self-Supervised Siamese pretraining on raw scrap',
    notablePaper: 'Spectral Sorting of Post-Consumer Flakes',
    topicShift: 'Direct material identification via shortwave infrared (SWIR)',
    color: '#C2410C'
  },
  {
    year: 2023,
    dominantMethod: 'Spatial-Spectral Transformers & Quantum Bio Probes',
    emergingMethod: 'Sub-50mW Quantized TinyML Microcontrollers',
    notablePaper: 'P06: BinNet-Tiny & P03: Quantum Entanglement',
    topicShift: 'Decentralized municipal point-of-disposal sorting & biomimetic sensors',
    color: '#B45309'
  },
  {
    year: 2024,
    dominantMethod: '120 FPS High-Speed Hyperspectral ViT (HyperSort)',
    emergingMethod: 'Zero-Annotation Contrastive E-Waste Disassembly',
    notablePaper: 'P04: HyperSort-ViT & P05: CircuitSiam',
    topicShift: 'Sub-8ms pneumatic ejection deadlines and black plastic recovery',
    color: '#F59E0B'
  },
  {
    year: 2025,
    dominantMethod: 'Event-Camera Neuromorphic & Physics-Informed Transformers',
    emergingMethod: 'Closed-Loop Aerodynamic Fluid Dynamics Feedback',
    notablePaper: 'Active Frontier (Opportunity Matrix Opp #01 & #02)',
    topicShift: 'Multi-layer composite flexible films and chaotic trajectory compensation',
    color: '#FDE047'
  }
];

export const TrendsScreen: React.FC<TrendsScreenProps> = ({
  onNavigate,
  onSelectPaper
}) => {
  const [selectedYear, setSelectedYear] = useState<number>(2024);

  return (
    <div className="space-y-8 animate-in fade-in duration-300 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B] uppercase tracking-wider">
            <TrendingUp className="w-4 h-4" /> Longitudinal Domain Dynamics
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            How the field is changing
          </h2>
          <p className="text-xs sm:text-sm text-stone-400">
            Historical method adoption, architectural shifts, and velocity across 2021–2025.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('innovations')}
            className="px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 hover:border-[#F59E0B] text-xs font-mono text-white transition-all flex items-center gap-1.5 hover:bg-white/[0.1]"
          >
            <Flame className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>Milestone Innovations</span>
          </button>
        </div>
      </div>

      {/* Top Synthesized Insight Statement */}
      <div className="glass-card p-6 space-y-3 border-l-4 border-l-[#F59E0B] border-y border-r border-white/[0.14] shadow-2xl rounded-2xl">
        <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B] font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-[#F59E0B]" /> ResearchIQ Trajectory Analysis
        </div>
        <p className="text-base sm:text-lg font-semibold text-white leading-snug">
          "Research activity has shifted from conventional 2D CNN-based spatial classification toward spatial-spectral transformers and edge-oriented microcontrollers."
        </p>
        <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
          While early 2021-2022 literature focused strictly on static laboratory bench accuracy of rigid plastic bottles, 2023-2025 efforts concentrate on pneumatic conveyor belt deadlines (sub-8ms), dark polymer carbon-black penetration, and solar-powered TinyML bins.
        </p>
      </div>

      {/* Signature Feature: Research Evolution Ribbon */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#F59E0B]" />
            <h3 className="text-base font-bold text-white font-mono uppercase tracking-wider">
              Research Evolution Ribbon (2021–2025)
            </h3>
          </div>
          <span className="font-mono text-xs text-stone-400">
            Click segment to inspect year
          </span>
        </div>

        {/* Horizontal Ribbon Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
          {EVOLUTION_RIBBON.map((item) => {
            const isSelected = selectedYear === item.year;
            return (
              <div
                key={item.year}
                onClick={() => setSelectedYear(item.year)}
                className={`glass-card p-4 rounded-xl cursor-pointer transition-all duration-200 flex flex-col justify-between space-y-3 relative overflow-hidden border-[1.5px] ${
                  isSelected
                    ? 'border-[#F59E0B] bg-white/[0.12] shadow-[0_0_24px_rgba(245,158,11,0.3)]'
                    : 'border-white/[0.15] hover:border-white/30'
                }`}
              >
                {/* Year Header */}
                <div className="flex items-center justify-between font-mono">
                  <span className="text-lg font-bold text-white">{item.year}</span>
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: item.color, boxShadow: `0 0 8px ${item.color}` }}
                  />
                </div>

                {/* Dominant vs Emerging */}
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="font-mono text-[9px] text-stone-400 uppercase font-bold">
                      Dominant Architecture:
                    </span>
                    <p className="font-medium text-white mt-0.5 line-clamp-2">
                      {item.dominantMethod}
                    </p>
                  </div>

                  <div>
                    <span className="font-mono text-[9px] text-[#F59E0B] uppercase font-bold">
                      Emerging Signal:
                    </span>
                    <p className="font-medium text-[#FDE047] mt-0.5 line-clamp-2">
                      {item.emergingMethod}
                    </p>
                  </div>
                </div>

                {/* Topic Shift */}
                <div className="pt-2 border-t border-white/10 font-mono text-[10px] text-stone-400">
                  {item.topicShift}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Multi-Chart Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Technology Adoption Bars */}
        <div className="glass-card p-6 space-y-4 rounded-2xl border-[1.5px] border-white/[0.14]">
          <div className="flex items-center justify-between">
            <h4 className="font-mono text-xs uppercase tracking-wider text-white font-bold flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#F59E0B]" /> Technology Adoption Velocity
            </h4>
            <span className="font-mono text-[11px] text-[#F59E0B] font-bold">% of analyzed corpus</span>
          </div>

          <div className="space-y-3.5 font-mono text-xs">
            {/* Hyperspectral ViT */}
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-white font-medium">Hyperspectral Vision Transformers</span>
                <span className="text-[#F59E0B] font-bold">48% (+32% YoY)</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#F59E0B] rounded-full w-[48%]" />
              </div>
            </div>

            {/* Self-Supervised Contrastive */}
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-white font-medium">Self-Supervised Contrastive</span>
                <span className="text-[#C2410C] font-bold">29% (+18% YoY)</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#B45309] to-[#C2410C] rounded-full w-[29%]" />
              </div>
            </div>

            {/* TinyML Edge MCUs */}
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-white font-medium">Sub-50mW TinyML MCUs</span>
                <span className="text-[#F59E0B] font-bold">16% (+12% YoY)</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#F59E0B] rounded-full w-[16%]" />
              </div>
            </div>

            {/* Legacy 2D CNNs */}
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-stone-400 font-medium">Legacy 2D RGB CNNs</span>
                <span className="text-[#F87171] font-bold">7% (-45% YoY)</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#F87171]/70 rounded-full w-[7%]" />
              </div>
            </div>
          </div>
        </div>

        {/* Dataset Usage Matrix */}
        <div className="glass-card p-6 space-y-4 rounded-2xl border-[1.5px] border-white/[0.14]">
          <div className="flex items-center justify-between">
            <h4 className="font-mono text-xs uppercase tracking-wider text-white font-bold flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#F59E0B]" /> Prominent Benchmark Datasets
            </h4>
            <span className="font-mono text-[11px] text-stone-400">Citation count</span>
          </div>

          <div className="space-y-3 font-sans text-xs">
            <div className="p-3 bg-white/[0.04] rounded-xl border border-white/10 flex items-center justify-between">
              <div>
                <span className="font-bold text-white">PolymerScan-100k</span>
                <p className="text-stone-400 text-[11px]">14 plastic resin grades (SWIR calibrated)</p>
              </div>
              <span className="font-mono font-bold text-[#F59E0B] text-sm">184 refs</span>
            </div>

            <div className="p-3 bg-white/[0.04] rounded-xl border border-white/10 flex items-center justify-between">
              <div>
                <span className="font-bold text-white">PCB-Recycle 50k</span>
                <p className="text-stone-400 text-[11px]">Multi-layer printed circuit board components</p>
              </div>
              <span className="font-mono font-bold text-[#F59E0B] text-sm">92 refs</span>
            </div>

            <div className="p-3 bg-white/[0.04] rounded-xl border border-white/10 flex items-center justify-between">
              <div>
                <span className="font-bold text-white">MuniSort-20k</span>
                <p className="text-stone-400 text-[11px]">Low-resolution municipal edge camera captures</p>
              </div>
              <span className="font-mono font-bold text-[#C2410C] text-sm">74 refs</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
