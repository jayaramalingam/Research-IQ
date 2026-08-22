import React, { useState } from 'react';
import {
  FolderArchive,
  Download,
  Trash2,
  ExternalLink,
  Plus,
  Clock,
  CheckCircle2,
  Share2,
  FileText,
  Layers
} from 'lucide-react';
import { NavTab } from '../types';

interface ReportsScreenProps {
  onNavigate: (tab: NavTab) => void;
  onOpenReport: (query: string) => void;
}

interface SavedReport {
  id: string;
  title: string;
  query: string;
  date: string;
  papersCount: number;
  gapsIdentified: number;
  status: 'Ready' | 'Processing';
  tags: string[];
}

const DEMO_REPORTS: SavedReport[] = [
  {
    id: 'rep-01',
    title: 'Industrial AI Waste Sorting & Spectral Robotics',
    query: 'AI-based industrial waste classification and autonomous sorting methodologies',
    date: '2025-02-18',
    papersCount: 38,
    gapsIdentified: 4,
    status: 'Ready',
    tags: ['Computer Vision', 'Hyperspectral', 'Robotics']
  },
  {
    id: 'rep-02',
    title: 'Quantum Coherence in Biological Microtubules',
    query: 'Quantum entanglement and macroscopic decoherence in biological cellular structures',
    date: '2025-02-14',
    papersCount: 22,
    gapsIdentified: 3,
    status: 'Ready',
    tags: ['Quantum Biology', 'Biophysics']
  },
  {
    id: 'rep-03',
    title: 'Solid-State Battery Electrolyte Synthesis',
    query: 'High-throughput solid electrolyte discovery via generative crystal diffusion models',
    date: '2025-01-29',
    papersCount: 45,
    gapsIdentified: 6,
    status: 'Ready',
    tags: ['Material Science', 'Energy']
  }
];

export const ReportsScreen: React.FC<ReportsScreenProps> = ({
  onNavigate,
  onOpenReport
}) => {
  const [reports, setReports] = useState<SavedReport[]>(DEMO_REPORTS);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setReports(reports.filter((r) => r.id !== id));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B] uppercase tracking-wider">
            <FolderArchive className="w-4 h-4" /> Scholarly Dossiers
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Research Dossiers & Saved Reports
          </h2>
          <p className="text-xs sm:text-sm text-stone-400">
            Exported literature syntheses, citation graphs, and opportunity matrices.
          </p>
        </div>

        <button
          onClick={() => onNavigate('overview')}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#B45309] to-[#F59E0B] hover:brightness-110 text-[#0C0B0A] font-mono text-xs font-bold flex items-center gap-1.5 shadow-[0_0_12px_rgba(245,158,11,0.4)] transition-all"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Research Query</span>
        </button>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {reports.map((report) => (
          <div
            key={report.id}
            onClick={() => onOpenReport(report.query)}
            className="glass-card p-5 sm:p-6 rounded-2xl cursor-pointer hover:border-[#F59E0B]/50 transition-all duration-200 flex flex-col justify-between space-y-4 group relative overflow-hidden shadow-xl border-[1.5px] border-white/[0.14]"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-[#F59E0B] bg-[#F59E0B]/15 px-2.5 py-0.5 rounded-md border border-[#F59E0B]/30">
                  {report.status}
                </span>
                <span className="font-mono text-xs text-stone-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {report.date}
                </span>
              </div>

              <h3 className="text-base font-bold text-white group-hover:text-[#F59E0B] transition-colors leading-snug">
                {report.title}
              </h3>

              <p className="text-xs font-sans text-stone-300 line-clamp-2">
                Query: "{report.query}"
              </p>
            </div>

            {/* Stats Row */}
            <div className="flex items-center justify-between pt-3 border-t border-white/10 font-mono text-xs">
              <div className="flex items-center gap-3">
                <span className="text-[#F59E0B] font-bold">{report.papersCount} papers</span>
                <span className="text-stone-500">•</span>
                <span className="text-[#C2410C]">{report.gapsIdentified} gaps</span>
              </div>

              <button
                type="button"
                onClick={(e) => handleDelete(report.id, e)}
                className="text-stone-400 hover:text-[#F87171] transition-colors p-1"
                aria-label="Delete report"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
