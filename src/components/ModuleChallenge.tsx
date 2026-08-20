import React, { useState } from 'react';
import {
  Award,
  Shield,
  HeartHandshake,
  Users,
  BookOpen,
  Sparkles,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  XCircle,
  HelpCircle,
  BarChart3,
  Flame,
  Check,
} from 'lucide-react';
import { CHALLENGE_QUESTIONS } from '../data/learningContent';
import { CategoryScore } from '../types';
import confetti from 'canvas-confetti';

interface ModuleChallengeProps {
  onComplete: (score: number, categoryScores: CategoryScore) => void;
  savedScore: number;
}

export const ModuleChallenge: React.FC<ModuleChallengeProps> = ({
  onComplete,
  savedScore,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(savedScore > 0);

  const currentQuestion = CHALLENGE_QUESTIONS[currentQuestionIndex];
  const selectedOptionId = selectedAnswers[currentQuestion.id];
  const selectedOption = currentQuestion.options.find((o) => o.id === selectedOptionId);

  const handleSelectOption = (optId: string) => {
    if (selectedOptionId) return; // Prevent changing after choosing
    setSelectedAnswers((prev) => ({ ...prev, [currentQuestion.id]: optId }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < CHALLENGE_QUESTIONS.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setIsSubmitted(true);
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.5 },
      });
    }
  };

  const handleRestartQuiz = () => {
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);
    setIsSubmitted(false);
  };

  // Calculate detailed category scores
  const calculateDetailedScores = () => {
    let literacyTotal = 0;
    let literacyCorrect = 0;

    let securityTotal = 0;
    let securityCorrect = 0;

    let ethicsTotal = 0;
    let ethicsCorrect = 0;

    let collabTotal = 0;
    let collabCorrect = 0;

    CHALLENGE_QUESTIONS.forEach((q) => {
      const ansId = selectedAnswers[q.id];
      const opt = q.options.find((o) => o.id === ansId);
      const isCorrect = opt?.isCorrect || false;

      if (q.category === 'literacy') {
        literacyTotal++;
        if (isCorrect) literacyCorrect++;
      } else if (q.category === 'security') {
        securityTotal++;
        if (isCorrect) securityCorrect++;
      } else if (q.category === 'ethics') {
        ethicsTotal++;
        if (isCorrect) ethicsCorrect++;
      } else if (q.category === 'collaboration') {
        collabTotal++;
        if (isCorrect) collabCorrect++;
      }
    });

    const totalCorrect = literacyCorrect + securityCorrect + ethicsCorrect + collabCorrect;
    const totalScore = Math.round((totalCorrect / CHALLENGE_QUESTIONS.length) * 100);

    const categoryScores: CategoryScore = {
      literacy: Math.round((literacyCorrect / (literacyTotal || 1)) * 100),
      security: Math.round((securityCorrect / (securityTotal || 1)) * 100),
      ethics: Math.round((ethicsCorrect / (ethicsTotal || 1)) * 100),
      collaboration: Math.round((collabCorrect / (collabTotal || 1)) * 100),
    };

    return { totalScore, totalCorrect, categoryScores };
  };

  const { totalScore, totalCorrect, categoryScores } = calculateDetailedScores();

  // Tier level
  const getTier = (score: number) => {
    if (score >= 90) return { title: 'DIGITAL ROLE MODEL', color: 'from-amber-400 to-emerald-400 text-amber-300 border-amber-500/40 bg-amber-950/40' };
    if (score >= 80) return { title: 'SMART DIGITAL CITIZEN', color: 'from-cyan-400 to-indigo-400 text-cyan-300 border-cyan-500/40 bg-cyan-950/40' };
    if (score >= 70) return { title: 'DIGITAL EXPLORER', color: 'from-blue-400 to-teal-400 text-blue-300 border-blue-500/40 bg-blue-950/40' };
    return { title: 'KEEP LEARNING & GROWING', color: 'from-rose-400 to-amber-400 text-rose-300 border-rose-500/40 bg-rose-950/40' };
  };

  const tier = getTier(totalScore);

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'literacy':
        return { label: 'Literasi Digital', icon: BookOpen, color: 'text-blue-400 bg-blue-500/10 border-blue-500/30' };
      case 'security':
        return { label: 'Keamanan Digital', icon: Shield, color: 'text-amber-400 bg-amber-500/10 border-amber-500/30' };
      case 'ethics':
        return { label: 'Etika Digital', icon: HeartHandshake, color: 'text-rose-400 bg-rose-500/10 border-rose-500/30' };
      case 'collaboration':
        return { label: 'Kolaborasi Digital', icon: Users, color: 'text-purple-400 bg-purple-500/10 border-purple-500/30' };
      default:
        return { label: 'Umum', icon: Sparkles, color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30' };
    }
  };

  const catMeta = getCategoryLabel(currentQuestion.category);
  const CatIcon = catMeta.icon;

  const handleFinishQuiz = () => {
    onComplete(totalScore, categoryScores);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Module Title Header */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 mb-3 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
          <Award className="w-3.5 h-3.5 text-emerald-400" />
          05 // CHALLENGE
        </div>
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
          05 — CHALLENGE
        </h1>
        <p className="mt-2 text-slate-300 text-sm sm:text-base font-sans">
          Seberapa siap kamu menjadi digital citizen?
        </p>
      </div>

      {!isSubmitted ? (
        /* QUIZ ACTIVE VIEW */
        <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
          
          {/* Progress Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800 mb-6 font-mono">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                QUESTION 0{currentQuestionIndex + 1} / {CHALLENGE_QUESTIONS.length}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${catMeta.color}`}>
                <CatIcon className="w-3.5 h-3.5" />
                {catMeta.label}
              </span>
            </div>

            <div className="text-xs font-bold text-slate-400">
              10 PTS / SOAL
            </div>
          </div>

          {/* Question Text */}
          <div className="mb-6">
            <h3 className="font-heading font-extrabold text-lg sm:text-xl text-white leading-relaxed mb-3">
              {currentQuestion.question}
            </h3>
          </div>

          <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest mb-3">
            PILIHAN JAWABAN:
          </h4>

          {/* Option Choices */}
          <div className="space-y-3 mb-6">
            {currentQuestion.options.map((opt) => {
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

          {/* Instant Feedback */}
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
                  <HelpCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <h4 className="font-bold text-sm mb-1 font-mono">
                    {selectedOption.isCorrect ? 'STATUS: JAWABAN BENAR (+10 POIN)' : 'STATUS: JAWABAN KURANG TEPAT (0 POIN)'}
                  </h4>
                  <p className="text-xs sm:text-sm leading-relaxed font-sans">
                    {currentQuestion.explanation}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Next Button */}
          {selectedOptionId && (
            <div className="flex justify-end">
              <button
                onClick={handleNextQuestion}
                className="py-3.5 px-8 rounded-full font-heading font-bold text-sm bg-white text-slate-950 hover:bg-emerald-50 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.25)] flex items-center gap-2 cursor-pointer uppercase tracking-wider"
              >
                <span>
                  {currentQuestionIndex < CHALLENGE_QUESTIONS.length - 1
                    ? 'SOAL BERIKUTNYA'
                    : 'LIHAT PROFIL LITERASI'}
                </span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          )}

        </div>
      ) : (
        /* QUIZ COMPLETED: DIGITAL CITIZEN PROFILE SCORECARD */
        <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/80 rounded-3xl p-6 sm:p-10 shadow-2xl relative">
          
          {/* Profile Header */}
          <div className="text-center max-w-xl mx-auto mb-8">
            <div className="w-20 h-20 rounded-3xl bg-cyan-500 shadow-[0_0_25px_rgba(6,182,212,0.5)] flex items-center justify-center mx-auto mb-4 text-slate-950">
              <Award className="w-10 h-10 text-slate-950 stroke-[2.5]" />
            </div>

            <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1">
              DIGITAL CITIZEN EVALUATION RESULT
            </span>

            <div className={`inline-block px-5 py-1.5 rounded-full border text-sm font-mono font-extrabold mb-3 ${tier.color}`}>
              LEVEL: {tier.title}
            </div>

            <h2 className="font-heading font-extrabold text-5xl text-white tracking-tight">
              {totalScore}%
            </h2>
            <p className="text-xs font-mono text-slate-400 mt-2">
              MENJAWAB BENAR {totalCorrect} DARI {CHALLENGE_QUESTIONS.length} TANTANGAN
            </p>
          </div>

          {/* 4 Pillars Competency Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-8">
            
            {/* Literacy */}
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 shadow-inner">
              <div className="flex items-center justify-between text-xs font-mono font-bold mb-2">
                <span className="flex items-center gap-1.5 text-cyan-400 uppercase tracking-wider">
                  <BookOpen className="w-4 h-4" />
                  Literasi Digital
                </span>
                <span className="text-white">{categoryScores.literacy}%</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-slate-800">
                <div
                  className="bg-cyan-400 h-full rounded-full transition-all duration-700 shadow-[0_0_8px_#22d3ee]"
                  style={{ width: `${categoryScores.literacy}%` }}
                />
              </div>
            </div>

            {/* Security */}
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 shadow-inner">
              <div className="flex items-center justify-between text-xs font-mono font-bold mb-2">
                <span className="flex items-center gap-1.5 text-amber-400 uppercase tracking-wider">
                  <Shield className="w-4 h-4" />
                  Keamanan Digital (Security)
                </span>
                <span className="text-white">{categoryScores.security}%</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-slate-800">
                <div
                  className="bg-amber-400 h-full rounded-full transition-all duration-700 shadow-[0_0_8px_#fbbf24]"
                  style={{ width: `${categoryScores.security}%` }}
                />
              </div>
            </div>

            {/* Ethics */}
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 shadow-inner">
              <div className="flex items-center justify-between text-xs font-mono font-bold mb-2">
                <span className="flex items-center gap-1.5 text-rose-400 uppercase tracking-wider">
                  <HeartHandshake className="w-4 h-4" />
                  Etika Digital (Ethics)
                </span>
                <span className="text-white">{categoryScores.ethics}%</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-slate-800">
                <div
                  className="bg-rose-400 h-full rounded-full transition-all duration-700 shadow-[0_0_8px_#fb7185]"
                  style={{ width: `${categoryScores.ethics}%` }}
                />
              </div>
            </div>

            {/* Collaboration */}
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 shadow-inner">
              <div className="flex items-center justify-between text-xs font-mono font-bold mb-2">
                <span className="flex items-center gap-1.5 text-purple-400 uppercase tracking-wider">
                  <Users className="w-4 h-4" />
                  Kolaborasi Digital
                </span>
                <span className="text-white">{categoryScores.collaboration}%</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-slate-800">
                <div
                  className="bg-purple-400 h-full rounded-full transition-all duration-700 shadow-[0_0_8px_#c084fc]"
                  style={{ width: `${categoryScores.collaboration}%` }}
                />
              </div>
            </div>

          </div>

          {/* Inspirational Takeaway Box */}
          <div className="max-w-2xl mx-auto p-5 rounded-2xl bg-slate-950/90 border border-cyan-800/40 text-center mb-8 shadow-xl">
            <Sparkles className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
            <p className="text-sm sm:text-base font-medium text-cyan-100 italic font-sans">
              "Kamu bukan hanya belajar menggunakan teknologi. Kamu sedang belajar menggunakan teknologi dengan bijak, aman, dan bertanggung jawab."
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={handleRestartQuiz}
              className="py-3 px-5 rounded-xl font-mono text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>ULANGI QUIZ</span>
            </button>

            <button
              onClick={handleFinishQuiz}
              className="py-3.5 px-8 rounded-full font-heading font-bold text-sm bg-white text-slate-950 hover:bg-cyan-50 active:scale-95 shadow-[0_0_25px_rgba(255,255,255,0.3)] flex items-center gap-2 cursor-pointer uppercase tracking-wider"
            >
              <span>LANJUT KE 06 REFLEKSI</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
