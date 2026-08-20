import React, { useState } from 'react';
import {
  Search,
  Brain,
  Shield,
  MessageSquareShare,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ChevronRight,
  BookOpen,
  AlertTriangle,
} from 'lucide-react';
import { EXPLORE_PILLARS, EXPLORE_SCENARIO } from '../data/learningContent';

interface ModuleExploreProps {
  onComplete: () => void;
}

export const ModuleExplore: React.FC<ModuleExploreProps> = ({ onComplete }) => {
  const [selectedPillarId, setSelectedPillarId] = useState<string>('mengakses');
  const [scenarioAnswer, setScenarioAnswer] = useState<string | null>(null);
  const [checkedPillars, setCheckedPillars] = useState<Record<string, boolean>>({
    mengakses: true,
  });

  const handleSelectPillar = (id: string) => {
    setSelectedPillarId(id);
    setCheckedPillars((prev) => ({ ...prev, [id]: true }));
  };

  const currentPillar = EXPLORE_PILLARS.find((p) => p.id === selectedPillarId) || EXPLORE_PILLARS[0];

  const getPillarIcon = (iconName: string) => {
    switch (iconName) {
      case 'Search':
        return Search;
      case 'Brain':
        return Brain;
      case 'Shield':
        return Shield;
      case 'MessageSquareShare':
        return MessageSquareShare;
      default:
        return BookOpen;
    }
  };

  const isScenarioCompleted = scenarioAnswer !== null;
  const isAllPillarsExplored = EXPLORE_PILLARS.every((p) => checkedPillars[p.id]);
  const canProceed = isScenarioCompleted;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Module Title Header */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 mb-3 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
          <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
          01 // EXPLORE
        </div>
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
          01 — EXPLORE
        </h1>
        <p className="mt-2 text-slate-300 text-sm sm:text-base font-sans">
          Yuk, kenali dunia literasi digital.
        </p>
      </div>

      {/* 4 Interactive Pillar Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {EXPLORE_PILLARS.map((pillar) => {
          const Icon = getPillarIcon(pillar.icon);
          const isSelected = selectedPillarId === pillar.id;
          const isViewed = checkedPillars[pillar.id];

          return (
            <button
              key={pillar.id}
              onClick={() => handleSelectPillar(pillar.id)}
              className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden group cursor-pointer ${
                isSelected
                  ? 'bg-slate-900 border-cyan-400 ring-1 ring-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.25)]'
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`w-9 h-9 rounded-xl bg-slate-950 flex items-center justify-center border border-slate-800 ${pillar.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                {isViewed && (
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                )}
              </div>
              <h3 className="font-heading font-extrabold text-sm text-white group-hover:text-cyan-300 transition-colors">
                {pillar.title}
              </h3>
              <p className="text-[11px] font-mono text-slate-400 mt-1 line-clamp-1">
                {pillar.tagline}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Pillar Card Detail */}
      <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl mb-8 relative">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
          <div>
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">
              {currentPillar.tagline}
            </span>
            <h2 className="font-heading font-extrabold text-2xl text-white mt-1">
              {currentPillar.title}
            </h2>
          </div>
          <div className="px-3.5 py-1.5 rounded-xl bg-cyan-950/60 border border-cyan-800/60 text-xs font-mono font-bold text-cyan-300">
            PILAR // LITERASI DIGITAL
          </div>
        </div>

        <p className="mt-5 text-sm sm:text-base text-slate-200 leading-relaxed font-sans">
          {currentPillar.summary}
        </p>

        {/* Practical Checklist for High School Students */}
        <div className="mt-6 space-y-2.5">
          <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
            PENERAPAN PRAKTIS KELAS 10:
          </h4>
          {currentPillar.details.map((detail, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-xs sm:text-sm text-slate-300"
            >
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span>{detail}</span>
            </div>
          ))}
        </div>

        {/* Pro Tip Box */}
        <div className="mt-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 shadow-[0_0_15px_rgba(245,158,11,0.1)]">
          <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-mono font-bold text-amber-300 block mb-0.5 tracking-wider">
              PRO TIP // WARGA DIGITAL CERDAS:
            </span>
            <p className="text-xs text-amber-100/90 leading-relaxed font-sans">
              {currentPillar.proTip}
            </p>
          </div>
        </div>
      </div>

      {/* Mini Scenario Section */}
      <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl mb-8 relative">
        <div className="flex items-center gap-2 text-cyan-400 font-mono font-bold text-xs uppercase tracking-widest mb-2">
          <HelpCircle className="w-4 h-4 text-cyan-400" />
          <span>MINI SCENARIO CHALLENGE</span>
        </div>
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-white mb-3">
          "Kamu mendapatkan berita mengejutkan di grup kelas. Judulnya membuatmu panik."
        </h2>
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-sm text-slate-300 mb-6 italic font-sans">
          {EXPLORE_SCENARIO.situation}
        </div>

        <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest mb-3">
          TINDAKAN PALING TEPAT:
        </h4>

        {/* Options */}
        <div className="space-y-3 mb-6">
          {EXPLORE_SCENARIO.options.map((opt) => {
            const isSelected = scenarioAnswer === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setScenarioAnswer(opt.id)}
                className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 cursor-pointer ${
                  isSelected
                    ? opt.isCorrect
                      ? 'bg-emerald-950/70 border-emerald-500 ring-1 ring-emerald-400 text-white shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                      : 'bg-rose-950/70 border-rose-500 ring-1 ring-rose-400 text-white shadow-[0_0_20px_rgba(244,63,94,0.2)]'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-300 hover:bg-slate-800/40'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 font-mono font-bold text-xs ${
                    isSelected
                      ? opt.isCorrect
                        ? 'bg-emerald-600 text-white'
                        : 'bg-rose-600 text-white'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {opt.id}
                </div>
                <div className="flex-1">
                  <p className="text-xs sm:text-sm font-medium font-sans">{opt.text}</p>
                </div>
                {isSelected && (
                  <div>
                    {opt.isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Scenario Feedback */}
        {scenarioAnswer && (
          <div
            className={`p-5 rounded-2xl border mb-6 ${
              EXPLORE_SCENARIO.options.find((o) => o.id === scenarioAnswer)?.isCorrect
                ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-100 shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                : 'bg-rose-950/60 border-rose-500/50 text-rose-100 shadow-[0_0_15px_rgba(244,63,94,0.15)]'
            }`}
          >
            <div className="flex items-start gap-3">
              {EXPLORE_SCENARIO.options.find((o) => o.id === scenarioAnswer)?.isCorrect ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              )}
              <div>
                <h4 className="font-bold text-sm mb-1 font-heading">
                  {EXPLORE_SCENARIO.options.find((o) => o.id === scenarioAnswer)?.isCorrect
                    ? 'Hebat! Keputusan Sangat Tepat'
                    : 'Perhatian! Perlu Tindakan Lebih Kritis'}
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed font-sans">
                  {EXPLORE_SCENARIO.options.find((o) => o.id === scenarioAnswer)?.feedback}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Action */}
        <div className="flex justify-end">
          <button
            disabled={!canProceed}
            onClick={onComplete}
            className={`py-3.5 px-8 rounded-full font-heading font-bold text-sm flex items-center gap-2 transition-all uppercase tracking-wider ${
              canProceed
                ? 'bg-white text-slate-950 hover:bg-cyan-50 shadow-[0_0_25px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95 cursor-pointer'
                : 'bg-slate-800 text-slate-600 border border-slate-800 cursor-not-allowed'
            }`}
          >
            <span>LANJUT KE 02 PROTECT</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

      </div>
    </div>
  );
};
