import React, { useState } from 'react';
import {
  FileText,
  Sparkles,
  Download,
  Copy,
  Check,
  RefreshCw,
  Share2,
  BookOpen,
  Layers,
  Settings2
} from 'lucide-react';
import { NavTab } from '../types';

interface LiteratureReviewScreenProps {
  onNavigate: (tab: NavTab) => void;
  onSelectPaper: (paperId: string) => void;
}

export const LiteratureReviewScreen: React.FC<LiteratureReviewScreenProps> = ({
  onNavigate,
  onSelectPaper
}) => {
  const [citationStyle, setCitationStyle] = useState<'IEEE' | 'APA' | 'Nature' | 'ACM'>('IEEE');
  const [copied, setCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    navigator.clipboard.writeText(
      `# Literature Review: Deep Learning Architectures for Autonomous Waste Sorting\n\n## 1. Introduction\nRecent advancements in deep learning have catalyzed a paradigm shift in automated industrial sorting...`
    );
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExport = (format: string) => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert(`Exporting Synthesized Literature Review as ${format.toUpperCase()}...`);
    }, 800);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B] uppercase tracking-wider">
            <FileText className="w-4 h-4" /> Academic Synthesis Engine
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Synthesized Literature Review
          </h2>
          <p className="text-xs sm:text-sm text-stone-400">
            Cohesive academic draft synthesized from 38 relevant papers with inline citations and evidence provenance.
          </p>
        </div>

        {/* Top Actions: Citation Style & Export */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center bg-white/[0.06] rounded-xl p-1 border border-white/15 text-xs font-mono">
            {(['IEEE', 'APA', 'Nature', 'ACM'] as const).map((style) => (
              <button
                key={style}
                onClick={() => setCitationStyle(style)}
                className={`px-3 py-1 rounded-lg transition-colors ${
                  citationStyle === style
                    ? 'bg-[#F59E0B] text-[#0C0B0A] font-bold shadow-[0_0_8px_#F59E0B]'
                    : 'text-stone-400 hover:text-white'
                }`}
              >
                {style}
              </button>
            ))}
          </div>

          <button
            onClick={handleCopy}
            className="px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/10 border border-white/15 text-xs font-mono text-white flex items-center gap-1.5 transition-all shadow-sm"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#F59E0B]" /> : <Copy className="w-3.5 h-3.5 text-stone-300" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            onClick={() => handleExport('pdf')}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#B45309] to-[#F59E0B] hover:brightness-110 text-[#0C0B0A] font-mono text-xs font-bold flex items-center gap-1.5 shadow-[0_0_12px_rgba(245,158,11,0.4)] transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* Synthesis Draft Article */}
      <article className="glass-card p-6 sm:p-10 rounded-2xl space-y-8 font-serif leading-relaxed text-white shadow-2xl border-[1.5px] border-white/[0.14] max-w-4xl mx-auto backdrop-blur-[28px]">
        {/* Title Header */}
        <div className="border-b border-white/10 pb-6 space-y-2 font-sans">
          <span className="font-mono text-xs text-[#F59E0B] uppercase tracking-widest font-bold">
            ResearchIQ Comprehensive Synthesis Draft
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Advances in Deep Learning Architectures and Spectral Sensing for Autonomous Waste Sorting: A Systematic Review
          </h1>
          <p className="text-xs text-stone-400 font-mono">
            Synthesized across 38 peer-reviewed publications · Target Domain: Industrial Computer Vision
          </p>
        </div>

        {/* Section 1: Introduction */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-sans text-white border-l-2 border-[#F59E0B] pl-3">
            1. Introduction & Theoretical Foundations
          </h2>
          <p className="text-sm text-stone-200 leading-relaxed">
            The escalating volume of post-consumer scrap and electronic waste has necessitated high-throughput automated material classification. Traditional sorting facilities predominantly relied on manual labor or simplistic RGB thresholding mechanisms, which severely suffered from illumination variance and surface contamination <span className="font-mono text-xs text-[#F59E0B] font-bold cursor-pointer hover:underline" onClick={() => onSelectPaper('paper-01')}>[P01]</span>.
          </p>
          <p className="text-sm text-stone-200 leading-relaxed">
            Recent paradigm shifts have transitioned the literature toward spatial-spectral transformers that simultaneously evaluate high-dimensional short-wave infrared (SWIR) spectral signatures and spatial geometry <span className="font-mono text-xs text-[#F59E0B] font-bold cursor-pointer hover:underline" onClick={() => onSelectPaper('paper-04')}>[P04]</span>.
          </p>
        </section>

        {/* Section 2: Methodological Taxonomies */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-sans text-white border-l-2 border-[#C2410C] pl-3">
            2. Methodological Taxonomies & Benchmark Disparities
          </h2>
          <p className="text-sm text-stone-200 leading-relaxed">
            Literature diverges sharply along two distinct deployment paradigms: centralized high-speed optical sorters on conveyor belts vs. decentralized point-of-disposal municipal microcontrollers. While centralized implementations leverage multi-head self-attention mechanisms capable of 120 FPS throughput <span className="font-mono text-xs text-[#F59E0B] font-bold cursor-pointer hover:underline" onClick={() => onSelectPaper('paper-04')}>[P04]</span>, edge microcontrollers mandate 8-bit integer quantization and sub-50mW power profiles <span className="font-mono text-xs text-[#F59E0B] font-bold cursor-pointer hover:underline" onClick={() => onSelectPaper('paper-06')}>[P06]</span>.
          </p>
        </section>

        {/* Section 3: Empirical Gaps and Future Trajectories */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-sans text-white border-l-2 border-[#B45309] pl-3">
            3. Identified Gaps & High-Impact Trajectories
          </h2>
          <p className="text-sm text-stone-200 leading-relaxed">
            Systematic analysis of limitation disclosures across the corpus reveals a prominent void in handling flexible multilayer composite films. Due to aerodynamic chaotic fluttering and surface reflectivity variations during free-fall, current models experience up to a 28% degradation in precision. Integrating neuromorphic event sensors with physics-informed fluid dynamics represents the foremost unexplored frontier in autonomous recycling automation.
          </p>
        </section>

        {/* References Section */}
        <section className="space-y-3 border-t border-white/10 pt-6 font-sans">
          <h3 className="text-sm font-bold uppercase tracking-wider text-stone-400 font-mono">
            Synthesized References ({citationStyle})
          </h3>
          <div className="space-y-2 text-xs font-mono text-stone-400">
            <div>[P01] Vaswani, A., et al. (2017). "Attention Is All You Need." NeurIPS.</div>
            <div>[P04] Chen, Y., et al. (2024). "High-Speed Hyperspectral Vision Transformers for Automated Scrap Sorting." IEEE T-PAMI.</div>
            <div>[P05] Kumar, S., & Zhao, H. (2024). "Self-Supervised Contrastive Learning for Electronic Component Disassembly." CVPR.</div>
            <div>[P06] Tanaka, K., et al. (2023). "Sub-50mW Quantized Convolutional Neural Networks for Edge Microcontrollers." ACM Embedded Systems.</div>
          </div>
        </section>
      </article>
    </div>
  );
};
