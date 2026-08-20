import React, { useState } from 'react';
import {
  Users,
  MessageSquare,
  History,
  FileSpreadsheet,
  Share2,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  FolderGit2,
  Laptop,
} from 'lucide-react';
import { COLLABORATE_SCENARIOS } from '../data/learningContent';
import { CollaborateScenario } from '../types';

interface ModuleCollaborateProps {
  onComplete: () => void;
}

export const ModuleCollaborate: React.FC<ModuleCollaborateProps> = ({ onComplete }) => {
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const currentScenario = COLLABORATE_SCENARIOS[currentScenarioIndex];
  const selectedOptionId = answers[currentScenario.id];
  const selectedOption = currentScenario.options.find((o) => o.id === selectedOptionId);

  const handleSelectOption = (optId: string) => {
    if (selectedOptionId) return;
    setAnswers((prev) => ({ ...prev, [currentScenario.id]: optId }));
  };

  const handleNext = () => {
    if (currentScenarioIndex < COLLABORATE_SCENARIOS.length - 1) {
      setCurrentScenarioIndex((prev) => prev + 1);
    }
  };

  const isAllAnswered = COLLABORATE_SCENARIOS.every((sc) => answers[sc.id] !== undefined);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Module Title Header */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40 mb-3 shadow-[0_0_10px_rgba(168,85,247,0.2)]">
          <Users className="w-3.5 h-3.5 text-purple-400" />
          04 // COLLABORATE
        </div>
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
          04 — COLLABORATE
        </h1>
        <p className="mt-2 text-slate-300 text-sm sm:text-base font-sans">
          Yuk, belajar bekerja sama di dunia digital.
        </p>
      </div>

      {/* Team Roster Card: Project Class 10 */}
      <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl mb-8 relative">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800 mb-6">
          <div>
            <span className="text-xs font-mono font-bold text-purple-400 uppercase tracking-widest">
              SIMULASI TUGAS KELOMPOK INFORMATIKA
            </span>
            <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-white mt-1">
              PROJECT CLASS 10 — Tim Presentasi Informatika
            </h2>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-xs font-mono font-bold text-purple-300">
            <Laptop className="w-4 h-4 text-cyan-400" />
            <span>WORKSPACE // CLOUD COLLAB</span>
          </div>
        </div>

        {/* Team Members */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 font-sans">
          {[
            { name: 'Alya', role: 'Riset & Informasi', color: 'border-blue-500/40 bg-blue-950/30 text-blue-300' },
            { name: 'Fira', role: 'Desain & Slide Deck', color: 'border-pink-500/40 bg-pink-950/30 text-pink-300' },
            { name: 'Nadia', role: 'Penyusun Naskah', color: 'border-amber-500/40 bg-amber-950/30 text-amber-300' },
            { name: 'Rani', role: 'Koordinator & Presenter', color: 'border-emerald-500/40 bg-emerald-950/30 text-emerald-300' },
          ].map((member, idx) => (
            <div key={idx} className={`p-3.5 rounded-2xl border ${member.color} shadow-lg`}>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] animate-pulse" />
                <span className="font-heading font-extrabold text-sm text-white">{member.name}</span>
              </div>
              <p className="text-[11px] text-slate-300 font-sans">{member.role}</p>
            </div>
          ))}
        </div>

        {/* Scenario Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none font-mono">
          {COLLABORATE_SCENARIOS.map((sc, idx) => {
            const isAnswered = answers[sc.id] !== undefined;
            const isCurrent = currentScenarioIndex === idx;
            return (
              <button
                key={sc.id}
                onClick={() => setCurrentScenarioIndex(idx)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                  isCurrent
                    ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)] ring-1 ring-purple-400'
                    : isAnswered
                    ? 'bg-slate-900 text-emerald-400 border border-emerald-500/40'
                    : 'bg-slate-950/80 text-slate-400 border border-slate-800 hover:bg-slate-800'
                }`}
              >
                <span>SITUATION 0{sc.id}</span>
                {isAnswered && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shadow-[0_0_6px_#34d399]" />}
              </button>
            );
          })}
        </div>

        {/* Current Scenario Card */}
        <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 mb-6">
          <div className="flex items-center justify-between gap-2 mb-2 font-mono">
            <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">
              {currentScenario.role}
            </span>
            <span className="text-xs text-slate-400">
              TOKOH: <strong className="text-cyan-300">{currentScenario.involvedPerson}</strong>
            </span>
          </div>

          <h3 className="font-heading font-extrabold text-lg text-white mb-2">
            {currentScenario.title}
          </h3>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4 font-sans">
            {currentScenario.situation}
          </p>

          {/* Chat snippet mock if available */}
          {currentScenario.chatSnippet && (
            <div className="p-3.5 rounded-xl bg-slate-900 border border-purple-900/50 text-xs text-purple-200 font-mono italic shadow-inner">
              💬 {currentScenario.chatSnippet}
            </div>
          )}
        </div>

        <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest mb-3">
          TINDAKAN TERBAIK TIM:
        </h4>

        {/* Options */}
        <div className="space-y-3 mb-6">
          {currentScenario.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            return (
              <button
                key={opt.id}
                disabled={!!selectedOptionId}
                onClick={() => handleSelectOption(opt.id)}
                className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 cursor-pointer ${
                  isSelected
                    ? opt.isCorrect
                      ? 'bg-emerald-950/80 border-emerald-500 ring-1 ring-emerald-400 text-white shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                      : 'bg-rose-950/80 border-rose-500 ring-1 ring-rose-400 text-white shadow-[0_0_20px_rgba(244,63,94,0.2)]'
                    : selectedOptionId
                    ? 'bg-slate-950/40 border-slate-800/40 text-slate-500 opacity-60'
                    : 'bg-slate-950/80 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60 text-slate-200'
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
                      <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-500 text-slate-950 shadow-[0_0_10px_#10b981]">
                        TEPAT
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-rose-500 text-white shadow-[0_0_10px_#f43f5e]">
                        KURANG TEPAT
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Feedback Display */}
        {selectedOption && (
          <div
            className={`p-5 rounded-2xl border mb-6 ${
              selectedOption.isCorrect
                ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-100 shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                : 'bg-rose-950/70 border-rose-500/50 text-rose-100 shadow-[0_0_15px_rgba(244,63,94,0.15)]'
            }`}
          >
            <div className="flex items-start gap-3">
              {selectedOption.isCorrect ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              )}
              <div>
                <h4 className="font-bold text-sm mb-1 font-mono">
                  {selectedOption.isCorrect ? 'STATUS: KEPUTUSAN KOLABORASI TEPAT' : 'STATUS: EVALUASI KOMUNIKASI DIPERLUKAN'}
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed font-sans">
                  {selectedOption.feedback}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Next / Finish Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
          <div className="flex items-center gap-2">
            {currentScenarioIndex > 0 && (
              <button
                onClick={() => setCurrentScenarioIndex((prev) => prev - 1)}
                className="px-4 py-2 rounded-xl font-mono text-xs font-bold bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer"
              >
                PREV
              </button>
            )}
            {currentScenarioIndex < COLLABORATE_SCENARIOS.length - 1 && selectedOptionId && (
              <button
                onClick={handleNext}
                className="px-4 py-2 rounded-xl font-mono text-xs font-bold bg-purple-600 text-white hover:bg-purple-500 shadow-md cursor-pointer"
              >
                NEXT SITUATION
              </button>
            )}
          </div>

          <button
            disabled={!isAllAnswered}
            onClick={onComplete}
            className={`py-3.5 px-8 rounded-full font-heading font-bold text-sm flex items-center gap-2 transition-all uppercase tracking-wider ${
              isAllAnswered
                ? 'bg-white text-slate-950 hover:bg-purple-50 shadow-[0_0_25px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95 cursor-pointer'
                : 'bg-slate-800 text-slate-600 border border-slate-800 cursor-not-allowed'
            }`}
          >
            <span>
              {isAllAnswered
                ? 'LANJUT KE 05 CHALLENGE'
                : `SELESAIKAN ${COLLABORATE_SCENARIOS.length - Object.keys(answers).length} SITUASI LAGI`}
            </span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

      </div>
    </div>
  );
};
