import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  Check,
  Sparkles,
  BarChart3,
  Bookmark,
  GitCompare,
  ArrowUpRight,
  ChevronDown,
  Layers,
  CheckCircle2,
  SlidersHorizontal,
  X,
  BookOpen
} from 'lucide-react';
import { Paper, FilterState, NavTab } from '../types';
import { DEMO_PAPERS } from '../data/demoData';
import { RelevanceGauge } from '../components/common/RelevanceGauge';
import { EvidenceThread } from '../components/common/EvidenceThread';

interface SearchResultsScreenProps {
  onSelectPaper: (paperId: string) => void;
  onNavigateToCompare: (selectedPaperIds: string[]) => void;
  onNavigate: (tab: NavTab) => void;
}

export const SearchResultsScreen: React.FC<SearchResultsScreenProps> = ({
  onSelectPaper,
  onNavigateToCompare,
  onNavigate
}) => {
  const [papers] = useState<Paper[]>(DEMO_PAPERS);
  const [selectedPaperIds, setSelectedPaperIds] = useState<string[]>(['paper-01', 'paper-04']);
  const [expandedInsightIds, setExpandedInsightIds] = useState<string[]>(['paper-01']);
  const [savedPaperIds, setSavedPaperIds] = useState<string[]>(['paper-01']);

  // Filters
  const [filterQuery, setFilterQuery] = useState('');
  const [minRelevance, setMinRelevance] = useState(80);
  const [selectedSource, setSelectedSource] = useState<string>('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [openAccessOnly, setOpenAccessOnly] = useState(false);
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);

  const toggleSelectPaper = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPaperIds.includes(id)) {
      setSelectedPaperIds(selectedPaperIds.filter((p) => p !== id));
    } else {
      setSelectedPaperIds([...selectedPaperIds, id]);
    }
  };

  const toggleInsight = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (expandedInsightIds.includes(id)) {
      setExpandedInsightIds(expandedInsightIds.filter((item) => item !== id));
    } else {
      setExpandedInsightIds([...expandedInsightIds, id]);
    }
  };

  const toggleSave = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (savedPaperIds.includes(id)) {
      setSavedPaperIds(savedPaperIds.filter((item) => item !== id));
    } else {
      setSavedPaperIds([...savedPaperIds, id]);
    }
  };

  const filteredPapers = useMemo(() => {
    return papers.filter((paper) => {
      if (filterQuery) {
        const q = filterQuery.toLowerCase();
        const matchTitle = paper.title.toLowerCase().includes(q);
        const matchAbstract = paper.abstract.toLowerCase().includes(q);
        const matchMethod = paper.methodology.toLowerCase().includes(q);
        if (!matchTitle && !matchAbstract && !matchMethod) return false;
      }
      if (paper.relevanceScore < minRelevance) return false;
      if (selectedSource !== 'All' && paper.source !== selectedSource) return false;
      if (selectedYear !== 'All' && paper.year.toString() !== selectedYear) return false;
      if (openAccessOnly && !paper.isOpenAccess) return false;
      return true;
    });
  }, [papers, filterQuery, minRelevance, selectedSource, selectedYear, openAccessOnly]);

  return (
    <div className="space-y-6 animate-in fade-in duration-300 relative pb-24">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Research landscape
          </h2>
          <p className="font-mono text-xs sm:text-sm text-[#F59E0B]">
            38 highly relevant sources found <span className="text-stone-400">· 147 scanned</span>
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setFilterPanelOpen(!filterPanelOpen)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/[0.14] hover:border-[#F59E0B]/50 text-xs font-mono text-white transition-all shadow-sm"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>Filters</span>
            {openAccessOnly || selectedSource !== 'All' || selectedYear !== 'All' ? (
              <span className="w-2 h-2 rounded-full bg-[#F59E0B] shadow-[0_0_6px_#F59E0B]" />
            ) : null}
          </button>

          <button
            onClick={() => onNavigate('map')}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#C2410C]/20 border border-[#C2410C]/40 hover:bg-[#C2410C]/30 text-xs font-mono text-[#FDBA74] transition-all shadow-[0_0_10px_rgba(194,65,12,0.3)]"
          >
            <Layers className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span className="hidden sm:inline">Constellation Map</span>
          </button>
        </div>
      </div>

      {/* Collapsible Filter Bar */}
      {filterPanelOpen && (
        <div className="glass-card p-4 sm:p-5 space-y-4 animate-in fade-in zoom-in-95 border-[1.5px] border-white/[0.14]">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-mono text-xs uppercase tracking-wider text-white font-bold flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-[#F59E0B]" /> Literature Filter Matrix
            </span>
            <button
              onClick={() => {
                setFilterQuery('');
                setMinRelevance(80);
                setSelectedSource('All');
                setSelectedYear('All');
                setOpenAccessOnly(false);
              }}
              className="text-[11px] font-mono text-[#F59E0B] hover:underline"
            >
              Reset Filters
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search in results */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-mono text-stone-400">Filter Keywords</label>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={filterQuery}
                  onChange={(e) => setFilterQuery(e.target.value)}
                  placeholder="e.g. transformer, edge, polymer..."
                  className="w-full bg-white/[0.06] border border-white/10 rounded-lg py-1.5 pl-8 pr-3 text-xs text-white focus:outline-none focus:border-[#F59E0B]"
                />
              </div>
            </div>

            {/* Min Relevance Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] font-mono">
                <span className="text-stone-400">Min Relevance</span>
                <span className="text-[#F59E0B] font-bold">{minRelevance}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="95"
                value={minRelevance}
                onChange={(e) => setMinRelevance(Number(e.target.value))}
                className="w-full accent-[#F59E0B] bg-white/10 h-1.5 rounded-lg cursor-pointer"
              />
            </div>

            {/* Source */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-mono text-stone-400">Source Index</label>
              <select
                value={selectedSource}
                onChange={(e) => setSelectedSource(e.target.value)}
                className="w-full bg-[#0C0B0A] border border-white/15 rounded-lg py-1.5 px-2.5 text-xs text-white focus:outline-none focus:border-[#F59E0B]"
              >
                <option value="All">All Sources</option>
                <option value="Semantic Scholar">Semantic Scholar</option>
                <option value="arXiv">arXiv</option>
                <option value="Crossref">Crossref</option>
                <option value="OpenAlex">OpenAlex</option>
              </select>
            </div>

            {/* Year & Open Access */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-mono text-stone-400">Publication Year</label>
              <div className="flex items-center gap-2">
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="flex-1 bg-[#0C0B0A] border border-white/15 rounded-lg py-1.5 px-2.5 text-xs text-white focus:outline-none focus:border-[#F59E0B]"
                >
                  <option value="All">All Years</option>
                  <option value="2024">2024</option>
                  <option value="2023">2023</option>
                  <option value="2022">2022</option>
                </select>

                <label className="flex items-center gap-1.5 text-xs font-mono text-stone-300 cursor-pointer whitespace-nowrap">
                  <input
                    type="checkbox"
                    checked={openAccessOnly}
                    onChange={(e) => setOpenAccessOnly(e.target.checked)}
                    className="rounded border-white/20 bg-white/10 text-[#F59E0B] accent-[#F59E0B]"
                  />
                  <span>Open Access</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Papers Results List */}
      <div className="space-y-4">
        {filteredPapers.map((paper) => {
          const isSelected = selectedPaperIds.includes(paper.id);
          const isInsightExpanded = expandedInsightIds.includes(paper.id);
          const isSaved = savedPaperIds.includes(paper.id);

          return (
            <article
              key={paper.id}
              onClick={() => onSelectPaper(paper.id)}
              className={`glass-card p-5 sm:p-6 flex flex-col gap-3.5 relative overflow-hidden group cursor-pointer transition-all duration-200 ${
                isSelected
                  ? 'border-[#F59E0B]/60 bg-white/[0.10] shadow-[0_0_24px_rgba(245,158,11,0.2)]'
                  : 'hover:border-white/30 hover:bg-white/[0.09]'
              }`}
            >
              {/* Card Header: Badges + Checkbox */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  {paper.isVerified ? (
                    <span className="font-mono text-[11px] bg-[#F59E0B]/15 text-[#FDE047] px-2.5 py-0.5 rounded-full border border-[#F59E0B]/30 font-semibold shadow-[0_0_8px_rgba(245,158,11,0.2)]">
                      Verified Source
                    </span>
                  ) : (
                    <span className="font-mono text-[11px] bg-[#F59E0B]/15 text-[#FDE047] px-2.5 py-0.5 rounded-full border border-[#F59E0B]/30 font-semibold">
                      Demo Paper
                    </span>
                  )}
                  <span className="font-mono text-xs text-stone-400">
                    {paper.year}
                  </span>
                  <span className="text-stone-600">•</span>
                  <span className="font-mono text-xs text-stone-300">
                    {paper.source}
                  </span>
                  {paper.isOpenAccess && (
                    <span className="font-mono text-[10px] text-[#F59E0B] bg-[#F59E0B]/10 px-2 py-0.5 rounded border border-[#F59E0B]/20">
                      Open Access PDF
                    </span>
                  )}
                </div>

                {/* Selection Checkbox */}
                <button
                  type="button"
                  onClick={(e) => toggleSelectPaper(paper.id, e)}
                  className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-all ${
                    isSelected
                      ? 'border-[#F59E0B] bg-[#F59E0B] text-[#0C0B0A] shadow-[0_0_10px_rgba(245,158,11,0.6)]'
                      : 'border-white/30 bg-white/[0.06] hover:border-white/60'
                  }`}
                  aria-label="Select paper for comparison"
                >
                  {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                </button>
              </div>

              {/* Paper Title */}
              <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#FDE047] transition-colors leading-snug pr-2">
                {paper.title}
              </h3>

              {/* Relevance Score Gauge */}
              <div className="flex items-center gap-4">
                <RelevanceGauge score={paper.relevanceScore} />
                <span className="font-mono text-xs text-stone-400">
                  {paper.citations} citations
                </span>
                <span className="text-stone-600">•</span>
                <span className="font-mono text-xs text-[#F59E0B] font-medium">
                  {paper.cluster}
                </span>
              </div>

              {/* Abstract Preview */}
              <p className="font-sans text-xs sm:text-sm text-stone-300 leading-relaxed line-clamp-2">
                {paper.abstract}
              </p>

              {/* Expandable Why Relevant? AI Insight Trigger */}
              <div>
                <button
                  type="button"
                  onClick={(e) => toggleInsight(paper.id, e)}
                  className="flex items-center gap-1.5 text-[#F59E0B] hover:text-white transition-colors font-mono text-xs font-medium py-1"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <span>Why relevant?</span>
                </button>

                {/* Expanded AI Insight Panel */}
                {isInsightExpanded && (
                  <div className="mt-2 bg-white/[0.06] border-l-2 border-[#F59E0B] p-4 rounded-r-xl text-xs space-y-2 animate-in fade-in duration-200 backdrop-blur-md">
                    <p className="text-stone-200 font-sans leading-relaxed">
                      {paper.whyRelevant}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 bg-black/30 p-2.5 rounded-lg font-mono text-[11px] text-stone-400 border border-white/5">
                      <span className="text-[#F59E0B] font-bold">Evidence Thread:</span>
                      <span className="text-[#FDE047]">{paper.displayId} → limitation analysis</span>
                      <span className="text-stone-600">·</span>
                      <span className="text-[#F59E0B]">{paper.bestResult}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Card Actions */}
              <div className="flex items-center justify-between pt-2.5 border-t border-white/10 font-mono text-xs">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={(e) => toggleSave(paper.id, e)}
                    className={`flex items-center gap-1.5 hover:text-[#F59E0B] transition-colors ${
                      isSaved ? 'text-[#F59E0B] font-bold' : 'text-stone-400'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-[#F59E0B]' : ''}`} />
                    <span>{isSaved ? 'Saved' : 'Save'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigateToCompare([paper.id]);
                    }}
                    className="flex items-center gap-1.5 text-stone-400 hover:text-white transition-colors"
                  >
                    <GitCompare className="w-3.5 h-3.5" />
                    <span>Compare</span>
                  </button>
                </div>

                <span className="text-[#F59E0B] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  <span>Read Paper Detail</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {/* Floating Glass Action Bar */}
      {selectedPaperIds.length > 0 && (
        <div className="sticky bottom-2 z-30 max-w-md mx-auto pt-2 pointer-events-auto">
          <div className="glass-card rounded-full p-2.5 sm:p-3 flex items-center justify-between shadow-[0_16px_48px_0_rgba(0,0,0,0.6)] border border-white/[0.22] backdrop-blur-[24px]">
            <div className="pl-4 font-mono text-xs text-white">
              <span className="font-bold text-[#F59E0B]">{selectedPaperIds.length}</span> papers selected
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onNavigateToCompare(selectedPaperIds)}
                disabled={selectedPaperIds.length < 2}
                className="bg-[#F59E0B] hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed text-[#0C0B0A] font-mono text-xs font-bold px-4 py-2 rounded-full transition-all flex items-center gap-1.5 shadow-[0_0_12px_rgba(245,158,11,0.5)] active:scale-95"
              >
                <GitCompare className="w-3.5 h-3.5" />
                <span>Compare ({selectedPaperIds.length})</span>
              </button>

              <button
                onClick={() => onNavigate('literature-review')}
                className="bg-gradient-to-r from-[#B45309] to-[#F59E0B] hover:brightness-110 text-[#0C0B0A] font-mono text-xs font-bold px-4 py-2 rounded-full transition-all flex items-center gap-1.5 shadow-[0_0_12px_rgba(245,158,11,0.4)] active:scale-95"
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Analyze</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
