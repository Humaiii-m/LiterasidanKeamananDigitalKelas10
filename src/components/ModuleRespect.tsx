import React, { useState } from 'react';
import {
  HeartHandshake,
  MessageSquare,
  ShieldCheck,
  Eye,
  Sparkles,
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  AlertOctagon,
  ArrowDown,
  Layers,
  Flame,
  Info,
} from 'lucide-react';
import { RESPECT_SCENARIOS } from '../data/learningContent';
import { ConsequenceScenario, ConsequenceOption } from '../types';

interface ModuleRespectProps {
  onComplete: () => void;
}

export const ModuleRespect: React.FC<ModuleRespectProps> = ({ onComplete }) => {
  const [activeScenarioIndex, setActiveScenarioIndex] = useState(0);
  const [selectedOptionByScenario, setSelectedOptionByScenario] = useState<Record<number, string>>({});

  const currentScenario = RESPECT_SCENARIOS[activeScenarioIndex];
  const selectedOptionId = selectedOptionByScenario[currentScenario.id];
  const selectedOption = currentScenario.options.find((o) => o.id === selectedOptionId);

  const handleSelectOption = (optionId: string) => {
    setSelectedOptionByScenario((prev) => ({ ...prev, [currentScenario.id]: optionId }));
  };

  const isAllScenariosExplored = RESPECT_SCENARIOS.every(
    (sc) => selectedOptionByScenario[sc.id] !== undefined
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Module Title Header */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40 mb-3 shadow-[0_0_10px_rgba(244,63,94,0.2)]">
          <HeartHandshake className="w-3.5 h-3.5 text-rose-400" />
          03 // RESPECT
        </div>
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
          03 — RESPECT
        </h1>
        <p className="mt-2 text-slate-300 text-sm sm:text-base font-sans">
          Setiap tindakan digital punya dampak.
        </p>
      </div>

      {/* Principles Pill Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {[
          { label: 'Privasi & Konsen', desc: 'Minta izin sebelum posting foto orang lain.', icon: Eye },
          { label: 'Netiket & Sopan', desc: 'Gunakan bahasa santun di chat & medsos.', icon: MessageSquare },
          { label: 'Anti-Cyberbullying', desc: 'Jadilah Upstander, bukan perundung.', icon: ShieldCheck },
          { label: 'Hargai Karya', desc: 'Cantumkan sitasi & hindari plagiarisme.', icon: Sparkles },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-slate-700/80 text-center flex flex-col items-center shadow-lg"
            >
              <div className="w-8 h-8 rounded-xl bg-rose-500/15 text-rose-400 border border-rose-500/30 flex items-center justify-center mb-2 shadow-[0_0_10px_rgba(244,63,94,0.2)]">
                <Icon className="w-4 h-4" />
              </div>
              <span className="font-heading font-bold text-xs text-white">{item.label}</span>
              <span className="text-[11px] text-slate-400 mt-0.5 leading-tight font-sans">{item.desc}</span>
            </div>
          );
        })}
      </div>

      {/* Main Feature: "WHAT WOULD YOU DO? — LIHAT DAMPAKNYA" */}
      <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl mb-8 relative">
        
        {/* Scenario Switcher Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none font-mono">
          {RESPECT_SCENARIOS.map((sc, idx) => {
            const isCompleted = selectedOptionByScenario[sc.id] !== undefined;
            const isCurrent = activeScenarioIndex === idx;
            return (
              <button
                key={sc.id}
                onClick={() => setActiveScenarioIndex(idx)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 cursor-pointer ${
                  isCurrent
                    ? 'bg-rose-600 text-white shadow-[0_0_15px_rgba(244,63,94,0.4)] ring-1 ring-rose-400'
                    : isCompleted
                    ? 'bg-slate-900 text-emerald-400 border border-emerald-500/40'
                    : 'bg-slate-950/80 text-slate-400 border border-slate-800 hover:bg-slate-800'
                }`}
              >
                <span>CASE 0{sc.id}: {sc.tag}</span>
                {isCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shadow-[0_0_6px_#34d399]" />}
              </button>
            );
          })}
        </div>

        {/* Current Case Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-rose-400 uppercase tracking-widest mb-1">
            <Layers className="w-4 h-4 text-rose-400" />
            <span>SIMULATION // CONSEQUENCE CHAIN LAB</span>
          </div>
          <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-white mb-2">
            {currentScenario.title}
          </h2>
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/80 border border-slate-800 text-sm text-slate-200 leading-relaxed italic font-sans">
            "{currentScenario.situation}"
          </div>
        </div>

        <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest mb-3">
          PILIH KEPUTUSAN YANG KAMU AMBIL:
        </h4>

        {/* Choice Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
          {currentScenario.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => handleSelectOption(opt.id)}
                className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? opt.isRecommended
                      ? 'bg-emerald-950/80 border-emerald-500 ring-1 ring-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)] text-white'
                      : 'bg-rose-950/80 border-rose-500 ring-1 ring-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.2)] text-white'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-heading font-extrabold text-sm text-white">
                    {opt.label}
                  </span>
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                      opt.isRecommended
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                    }`}
                  >
                    {opt.isRecommended ? 'BERETIKA' : 'BERISIKO'}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">{opt.actionText}</p>
              </button>
            );
          })}
        </div>

        {/* Visual Consequence Chain (TINDAKAN -> DAMPAK -> SOSIAL -> JANGKA PANJANG) */}
        {selectedOption && (
          <div className="p-6 rounded-3xl bg-slate-950/90 border border-slate-800 shadow-2xl mb-6 animate-fade-in relative">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800 mb-5">
              <span className="font-mono font-bold text-xs text-cyan-400 flex items-center gap-1.5 uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                CONSEQUENCE CHAIN (RANTAI KONSEKUENSI):
              </span>
              <span
                className={`text-xs font-mono font-bold px-3 py-1 rounded-full ${
                  selectedOption.isRecommended
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                }`}
              >
                {selectedOption.isRecommended ? 'DAMPAK POSITIF' : 'DAMPAK NEGATIF'}
              </span>
            </div>

            {/* Step-by-step Flow Visualizer */}
            <div className="space-y-4 max-w-2xl mx-auto">
              
              {/* Step 1 */}
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-slate-800 text-slate-300 font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 border border-slate-700">
                  1
                </div>
                <div className="flex-1 p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-200">
                  <strong className="text-slate-400 block text-[11px] font-mono uppercase tracking-wider">Tindakan Awal:</strong>
                  <span className="font-sans">{selectedOption.chain.step1Action}</span>
                </div>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-slate-600" />
              </div>

              {/* Step 2 */}
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-slate-800 text-slate-300 font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 border border-slate-700">
                  2
                </div>
                <div className="flex-1 p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-200">
                  <strong className="text-slate-400 block text-[11px] font-mono uppercase tracking-wider">Reaksi Langsung di Medsos/Grup:</strong>
                  <span className="font-sans">{selectedOption.chain.step2Immediate}</span>
                </div>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-slate-600" />
              </div>

              {/* Step 3 */}
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-slate-800 text-slate-300 font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 border border-slate-700">
                  3
                </div>
                <div className="flex-1 p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-200">
                  <strong className="text-slate-400 block text-[11px] font-mono uppercase tracking-wider">Dampak Psikologis & Pertemanan:</strong>
                  <span className="font-sans">{selectedOption.chain.step3SocialImpact}</span>
                </div>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-slate-600" />
              </div>

              {/* Step 4 */}
              <div className="flex items-start gap-3">
                <div
                  className={`w-7 h-7 rounded-full font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 ${
                    selectedOption.isRecommended
                      ? 'bg-emerald-600 text-white shadow-[0_0_10px_#10b981]'
                      : 'bg-rose-600 text-white shadow-[0_0_10px_#f43f5e]'
                  }`}
                >
                  4
                </div>
                <div
                  className={`flex-1 p-3 rounded-xl border text-xs sm:text-sm ${
                    selectedOption.isRecommended
                      ? 'bg-emerald-950/50 border-emerald-800/60 text-emerald-200'
                      : 'bg-rose-950/50 border-rose-800/60 text-rose-200'
                  }`}
                >
                  <strong className="block text-[11px] font-mono uppercase tracking-wider opacity-80">Jejak Digital & Reputasi Jangka Panjang:</strong>
                  <span className="font-sans">{selectedOption.chain.step4LongTerm}</span>
                </div>
              </div>

            </div>

            {/* Takeaway Insight */}
            <div className="mt-6 p-4 rounded-2xl bg-cyan-950/50 border border-cyan-800/50 text-xs sm:text-sm text-cyan-200 flex items-start gap-3">
              <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block mb-0.5 font-mono">PESAN MORAL PEMBELAJARAN:</strong>
                <p className="font-sans">{selectedOption.takeaway}</p>
              </div>
            </div>

          </div>
        )}

        {/* Case Progression Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
          <div className="flex items-center gap-2">
            <button
              disabled={activeScenarioIndex === 0}
              onClick={() => setActiveScenarioIndex((prev) => prev - 1)}
              className="px-4 py-2 rounded-xl font-mono text-xs font-bold bg-slate-800 text-slate-300 disabled:opacity-40 hover:bg-slate-700 cursor-pointer"
            >
              PREV CASE
            </button>
            <button
              disabled={activeScenarioIndex === RESPECT_SCENARIOS.length - 1}
              onClick={() => setActiveScenarioIndex((prev) => prev + 1)}
              className="px-4 py-2 rounded-xl font-mono text-xs font-bold bg-slate-800 text-slate-300 disabled:opacity-40 hover:bg-slate-700 cursor-pointer"
            >
              NEXT CASE
            </button>
          </div>

          <button
            disabled={!isAllScenariosExplored}
            onClick={onComplete}
            className={`py-3.5 px-8 rounded-full font-heading font-bold text-sm flex items-center gap-2 transition-all uppercase tracking-wider ${
              isAllScenariosExplored
                ? 'bg-white text-slate-950 hover:bg-rose-50 shadow-[0_0_25px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95 cursor-pointer'
                : 'bg-slate-800 text-slate-600 border border-slate-800 cursor-not-allowed'
            }`}
          >
            <span>
              {isAllScenariosExplored
                ? 'LANJUT KE 04 COLLABORATE'
                : `SELESAIKAN ${RESPECT_SCENARIOS.length - Object.keys(selectedOptionByScenario).length} KASUS LAGI`}
            </span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

      </div>
    </div>
  );
};
