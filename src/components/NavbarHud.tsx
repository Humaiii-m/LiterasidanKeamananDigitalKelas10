import React from 'react';
import {
  Shield,
  Compass,
  Lock,
  HeartHandshake,
  Users,
  Award,
  BookOpen,
  Sparkles,
  RotateCcw,
  CheckCircle2,
} from 'lucide-react';
import { MissionStep, Badge } from '../types';

interface NavbarHudProps {
  currentStep: MissionStep;
  unlockedSteps: MissionStep[];
  completedSteps: MissionStep[];
  onNavigate: (step: MissionStep) => void;
  onReset: () => void;
  earnedBadges: Badge[];
  studentName: string;
}

const STEP_ITEMS: { id: MissionStep; label: string; number: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'explore', label: 'EXPLORE', number: '01', icon: BookOpen },
  { id: 'protect', label: 'PROTECT', number: '02', icon: Lock },
  { id: 'respect', label: 'RESPECT', number: '03', icon: HeartHandshake },
  { id: 'collaborate', label: 'COLLABORATE', number: '04', icon: Users },
  { id: 'challenge', label: 'CHALLENGE', number: '05', icon: Award },
  { id: 'reflect', label: 'REFLECT', number: '06', icon: Sparkles },
];

export const NavbarHud: React.FC<NavbarHudProps> = ({
  currentStep,
  unlockedSteps,
  completedSteps,
  onNavigate,
  onReset,
  earnedBadges,
  studentName,
}) => {
  if (currentStep === 'welcome') return null;

  // Calculate progress percentage across the 6 core learning modules
  const coreSteps: MissionStep[] = ['explore', 'protect', 'respect', 'collaborate', 'challenge', 'reflect'];
  const completedCoreCount = coreSteps.filter((s) => completedSteps.includes(s)).length;
  const progressPercent = Math.round((completedCoreCount / coreSteps.length) * 100);

  return (
    <header className="sticky top-0 z-50 w-full bg-slate-950/85 backdrop-blur-md border-b border-slate-800 shadow-2xl relative">
      {/* Subtle top cyan line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          
          {/* Brand & Student Mission Status */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => onNavigate('welcome')}
              className="flex items-center gap-3 group text-left transition-transform active:scale-95"
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.5)] flex items-center justify-center text-slate-950 font-bold transition-transform group-hover:scale-105">
                <Shield className="w-5 h-5 text-slate-950 stroke-[2.5]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-heading font-extrabold text-white text-base tracking-tight leading-none">
                    DIGITAL
                  </h1>
                  <span className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/50">
                    CITIZEN HUB
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono flex items-center gap-2 mt-1">
                  {studentName ? (
                    <span className="text-cyan-300 font-medium truncate max-w-[140px]">
                      {studentName}
                    </span>
                  ) : (
                    <span className="text-slate-400">Class 10 Student</span>
                  )}
                  <span className="text-slate-600">•</span>
                  <span className="text-emerald-400 font-mono font-semibold">{earnedBadges.length} BADGES</span>
                </p>
              </div>
            </button>

            {/* Mobile Progress Pill */}
            <div className="md:hidden flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950/80 px-3 py-1 rounded-full border border-cyan-500/40 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                {progressPercent}%
              </span>
              <button
                onClick={onReset}
                title="Ulangi dari awal"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Step Track Navigation */}
          <nav className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            {/* Intro Pill if on video intro */}
            {currentStep === 'video_intro' && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/20 border border-cyan-400 text-cyan-200 text-xs font-mono font-bold shadow-[0_0_15px_rgba(6,182,212,0.3)] animate-pulse">
                <Compass className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
                <span>SEBELUM KITA MULAI</span>
              </div>
            )}

            {STEP_ITEMS.map((step) => {
              const isUnlocked = unlockedSteps.includes(step.id);
              const isCompleted = completedSteps.includes(step.id);
              const isCurrent = currentStep === step.id;
              const Icon = step.icon;

              return (
                <button
                  key={step.id}
                  disabled={!isUnlocked}
                  onClick={() => onNavigate(step.id)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs transition-all whitespace-nowrap font-mono ${
                    isCurrent
                      ? 'bg-cyan-500/15 border border-cyan-400 text-white shadow-[inset_0_0_12px_rgba(6,182,212,0.25)] shadow-[0_0_15px_rgba(6,182,212,0.3)] ring-1 ring-cyan-400 font-bold'
                      : isCompleted
                      ? 'bg-slate-900/70 text-emerald-400 border border-emerald-500/40 hover:bg-slate-800 hover:border-emerald-400/60 font-medium'
                      : isUnlocked
                      ? 'bg-slate-900/60 text-slate-300 border border-slate-700 hover:bg-slate-800 hover:border-slate-600 font-medium'
                      : 'bg-slate-950/40 text-slate-600 border border-slate-900 cursor-not-allowed opacity-50 font-normal'
                  }`}
                >
                  <span className={isCurrent ? 'text-cyan-400 font-bold' : isCompleted ? 'text-emerald-400' : 'text-slate-500'}>
                    {step.number}
                  </span>
                  <span className="font-heading uppercase tracking-wide font-bold">
                    {step.label}
                  </span>
                  {isCompleted ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  ) : isCurrent ? (
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_6px_#22d3ee]" />
                  ) : !isUnlocked ? (
                    <Lock className="w-3 h-3 text-slate-600" />
                  ) : (
                    <Icon className="w-3.5 h-3.5 text-slate-400" />
                  )}
                </button>
              );
            })}

            {/* Desktop Reset Button */}
            <div className="hidden md:flex items-center pl-2">
              <button
                onClick={onReset}
                title="Reset Misi"
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-mono text-slate-400 hover:text-rose-400 hover:bg-rose-950/40 border border-slate-800 hover:border-rose-800/50 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">RESET</span>
              </button>
            </div>
          </nav>
        </div>

        {/* Global Progress Bar Line */}
        <div className="mt-2.5 flex items-center gap-3">
          <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden border border-slate-800">
            <div
              className="bg-cyan-500 h-full rounded-full transition-all duration-500 ease-out shadow-[0_0_12px_rgba(6,182,212,0.8)]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="text-[11px] font-mono font-bold text-cyan-400 whitespace-nowrap min-w-[110px] text-right tracking-wider">
            PROGRESS {progressPercent}%
          </div>
        </div>
      </div>
    </header>
  );
};
