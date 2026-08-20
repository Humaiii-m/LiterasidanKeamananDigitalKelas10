import React, { useState } from 'react';
import {
  Lock,
  KeyRound,
  SmartphoneNfc,
  FishSymbol,
  Fingerprint,
  Footprints,
  UsersRound,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Award,
  Zap,
} from 'lucide-react';
import { SECURITY_TOPICS, SECURITY_GAME_SCENARIOS } from '../data/learningContent';
import confetti from 'canvas-confetti';

interface ModuleProtectProps {
  onComplete: (score: number) => void;
  savedScore: number;
}

export const ModuleProtect: React.FC<ModuleProtectProps> = ({
  onComplete,
  savedScore,
}) => {
  // Tabs: 'learn' (interactive cards & labs) or 'game' (Aman atau Bahaya?)
  const [activeTab, setActiveTab] = useState<'learn' | 'game'>('learn');

  // Password strength interactive lab
  const [testPassword, setTestPassword] = useState('');
  
  // Game states
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [gameFinished, setGameFinished] = useState(savedScore > 0);

  // Compute password score
  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return { score: 0, label: 'Ketik password untuk menguji', color: 'bg-slate-700' };
    let points = 0;
    if (pwd.length >= 8) points += 20;
    if (pwd.length >= 12) points += 25;
    if (/[A-Z]/.test(pwd)) points += 15;
    if (/[a-z]/.test(pwd)) points += 15;
    if (/[0-9]/.test(pwd)) points += 15;
    if (/[^A-Za-z0-9]/.test(pwd)) points += 15;

    if (points >= 85) return { score: points, label: 'Sangat Kuat (Aman Sekali!)', color: 'bg-emerald-500 text-emerald-400' };
    if (points >= 60) return { score: points, label: 'Cukup Kuat', color: 'bg-cyan-500 text-cyan-400' };
    if (points >= 35) return { score: points, label: 'Lemah (Mudah Diretas)', color: 'bg-amber-500 text-amber-400' };
    return { score: points, label: 'Sangat Rentan!', color: 'bg-rose-500 text-rose-400' };
  };

  const strength = getPasswordStrength(testPassword);

  const currentScenario = SECURITY_GAME_SCENARIOS[currentScenarioIndex];
  const selectedOptionId = userAnswers[currentScenario.id];
  const selectedOption = currentScenario.options.find((o) => o.id === selectedOptionId);

  const handleSelectOption = (optionId: string) => {
    if (selectedOptionId) return; // Prevent changing after answered
    setUserAnswers((prev) => ({ ...prev, [currentScenario.id]: optionId }));
  };

  const handleNextScenario = () => {
    if (currentScenarioIndex < SECURITY_GAME_SCENARIOS.length - 1) {
      setCurrentScenarioIndex((prev) => prev + 1);
    } else {
      setGameFinished(true);
      // Trigger small confetti
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    }
  };

  const handleRestartGame = () => {
    setUserAnswers({});
    setCurrentScenarioIndex(0);
    setGameFinished(false);
  };

  // Calculate final game score (out of 100)
  const calculateScore = () => {
    let safeCount = 0;
    SECURITY_GAME_SCENARIOS.forEach((sc) => {
      const ansId = userAnswers[sc.id];
      const opt = sc.options.find((o) => o.id === ansId);
      if (opt && opt.isSafe) safeCount++;
    });
    return Math.round((safeCount / SECURITY_GAME_SCENARIOS.length) * 100);
  };

  const finalScore = gameFinished ? calculateScore() : savedScore;

  const handleFinish = () => {
    onComplete(finalScore);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Module Title Header */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 mb-3 shadow-[0_0_10px_rgba(245,158,11,0.2)]">
          <Lock className="w-3.5 h-3.5 text-amber-400" />
          02 // PROTECT
        </div>
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
          02 — PROTECT
        </h1>
        <p className="mt-2 text-slate-300 text-sm sm:text-base font-sans">
          Sudah yakin akun dan datamu aman?
        </p>

        {/* Tab Switcher */}
        <div className="flex items-center justify-center gap-2 mt-6">
          <button
            onClick={() => setActiveTab('learn')}
            className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-mono font-bold transition-all cursor-pointer ${
              activeTab === 'learn'
                ? 'bg-amber-500 text-slate-950 shadow-[0_0_15px_rgba(245,158,11,0.4)]'
                : 'bg-slate-900/80 border border-slate-800 text-slate-300 hover:bg-slate-800'
            }`}
          >
            TIPS KEAMANAN
          </button>
          <button
            onClick={() => setActiveTab('game')}
            className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'game'
                ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 shadow-[0_0_15px_rgba(244,63,94,0.4)]'
                : 'bg-slate-900/80 border border-slate-800 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Flame className="w-4 h-4 text-amber-400" />
            <span>GAME: AMAN / BAHAYA?</span>
            {gameFinished && (
              <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-slate-950 text-emerald-400 rounded-full border border-emerald-500/40">
                {finalScore}/100
              </span>
            )}
          </button>
        </div>
      </div>

      {activeTab === 'learn' ? (
        /* PART 1: INTERACTIVE SECURITY CONCEPTS & LAB */
        <div className="space-y-8">
          
          {/* Grid of Security Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SECURITY_TOPICS.map((topic, idx) => (
              <div
                key={idx}
                className="p-5 rounded-3xl bg-slate-900/80 backdrop-blur-md border border-slate-700/80 hover:border-amber-500/50 transition-all shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center mb-3.5 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.2)]">
                    {idx === 0 && <KeyRound className="w-5 h-5" />}
                    {idx === 1 && <SmartphoneNfc className="w-5 h-5" />}
                    {idx === 2 && <FishSymbol className="w-5 h-5" />}
                    {idx === 3 && <Fingerprint className="w-5 h-5" />}
                    {idx === 4 && <Lock className="w-5 h-5" />}
                    {idx === 5 && <Footprints className="w-5 h-5" />}
                    {idx === 6 && <UsersRound className="w-5 h-5" />}
                  </div>
                  <h3 className="font-heading font-extrabold text-base text-white mb-1.5">
                    {topic.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {topic.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Password Strength Lab */}
          <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
            <div className="flex items-center gap-2 text-amber-400 font-mono font-bold text-xs uppercase tracking-widest mb-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>INTERACTIVE LAB // PASSWORD STRENGTH ANALYZER</span>
            </div>
            <h2 className="font-heading font-extrabold text-xl text-white mb-2">
              Berapa Lama Passwordmu Bisa Ditebak Hacker?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mb-5 font-sans">
              Coba ketikkan contoh password simulasi (jangan gunakan password aslimu!) untuk melihat indikator kekuatannya secara real-time.
            </p>

            <div className="max-w-xl space-y-3">
              <div className="relative">
                <input
                  type="text"
                  value={testPassword}
                  onChange={(e) => setTestPassword(e.target.value)}
                  placeholder="Ketik contoh password di sini... (misal: Kucing_Melompat#2026)"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 placeholder:text-slate-500 font-mono"
                />
              </div>

              {/* Strength Bar */}
              <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
                <div
                  className={`h-full transition-all duration-300 shadow-[0_0_10px_currentColor] ${strength.color.split(' ')[0]}`}
                  style={{ width: `${Math.max(strength.score, 5)}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-xs font-mono font-bold">
                <span className="text-slate-400">STATUS KEKUATAN:</span>
                <span className={strength.color.split(' ')[1] || 'text-slate-400'}>
                  {strength.label}
                </span>
              </div>

              {/* Recipe for Strong Password */}
              <div className="mt-4 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs space-y-1.5 text-slate-300 font-sans">
                <p className="font-mono font-bold text-amber-300">FORMULA PASSPHRASE KUAT:</p>
                <p>1. Gabungkan 3-4 kata acak yang memiliki makna bagi kamu.</p>
                <p>2. Selipkan huruf besar, simbol (seperti #, _, !), dan angka acak.</p>
                <p className="text-emerald-400 font-mono font-bold">Contoh: Bunga_Matahari#892!Pagi</p>
              </div>
            </div>
          </div>

          {/* CTA to start Game */}
          <div className="p-6 rounded-3xl bg-slate-900/80 backdrop-blur-md border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
            <div>
              <h3 className="font-heading font-extrabold text-lg text-white">
                Siap menguji kemampuanmu?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 font-sans">
                Cari tahu mana tindakan yang AMAN dan mana yang BAHAYA dalam 8 skenario nyata.
              </p>
            </div>
            <button
              onClick={() => setActiveTab('game')}
              className="py-3 px-6 rounded-full font-heading font-bold text-sm bg-white text-slate-950 hover:bg-amber-50 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.25)] flex items-center gap-2 whitespace-nowrap cursor-pointer uppercase tracking-wider"
            >
              <span>YUK, MULAI GAME</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>

        </div>
      ) : (
        /* PART 2: GAME "AMAN ATAU BAHAYA?" (8 SCENARIOS) */
        <div className="space-y-6">
          
          {!gameFinished ? (
            <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
              
              {/* Game HUD Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800 mb-6 font-mono">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    SCENARIO 0{currentScenarioIndex + 1} / 0{SECURITY_GAME_SCENARIOS.length}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300">
                    {currentScenario.contextTag}
                  </span>
                </div>

                <div className="text-xs font-bold text-slate-400">
                  TARGET: 100 PTS
                </div>
              </div>

              {/* Scenario Card */}
              <div className="mb-6">
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white mb-3">
                  {currentScenario.title}
                </h3>
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/80 border border-slate-800 text-sm sm:text-base text-slate-200 leading-relaxed font-sans">
                  {currentScenario.situation}
                </div>
              </div>

              <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest mb-3">
                PILIH TINDAKAN PALING AMAN:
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
                          ? opt.isSafe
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
                            ? opt.isSafe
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
                          {opt.isSafe ? (
                            <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-500 text-slate-950 flex items-center gap-1 shadow-[0_0_10px_#10b981]">
                              <ShieldCheck className="w-3.5 h-3.5" /> AMAN
                            </span>
                          ) : (
                            <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-rose-500 text-white flex items-center gap-1 shadow-[0_0_10px_#f43f5e]">
                              <ShieldAlert className="w-3.5 h-3.5" /> BAHAYA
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
                    selectedOption.isSafe
                      ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-100 shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                      : 'bg-rose-950/70 border-rose-500/50 text-rose-100 shadow-[0_0_15px_rgba(244,63,94,0.15)]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {selectedOption.isSafe ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <h4 className="font-bold text-sm mb-1 font-mono">
                        {selectedOption.isSafe ? 'STATUS: AMAN' : 'STATUS: BAHAYA!'}
                      </h4>
                      <p className="text-xs sm:text-sm leading-relaxed mb-2 font-sans">
                        {selectedOption.feedback}
                      </p>
                      <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs text-slate-300 font-sans">
                        <strong className="text-cyan-300 font-mono">ANALISIS RISIKO:</strong> {selectedOption.riskAnalysis}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Next Scenario Button */}
              {selectedOptionId && (
                <div className="flex justify-end">
                  <button
                    onClick={handleNextScenario}
                    className="py-3.5 px-8 rounded-full font-heading font-bold text-sm bg-white text-slate-950 hover:bg-amber-50 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.25)] flex items-center gap-2 cursor-pointer uppercase tracking-wider"
                  >
                    <span>
                      {currentScenarioIndex < SECURITY_GAME_SCENARIOS.length - 1
                        ? 'SKENARIO BERIKUTNYA'
                        : 'LIHAT SKOR KEAMANAN'}
                    </span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              )}

            </div>
          ) : (
            /* GAME FINISHED SCORECARD */
            <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/80 rounded-3xl p-8 shadow-2xl text-center relative">
              <div className="w-20 h-20 rounded-3xl bg-amber-500 shadow-[0_0_25px_rgba(245,158,11,0.5)] flex items-center justify-center mx-auto mb-4 text-slate-950">
                <Award className="w-10 h-10 text-slate-950 stroke-[2.5]" />
              </div>

              <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 inline-block mb-2">
                MISSION COMPLETED
              </span>
              <h2 className="font-heading font-extrabold text-3xl text-white">
                SECURITY SCORE: {finalScore}/100
              </h2>

              <p className="mt-2 text-sm text-slate-300 max-w-md mx-auto font-sans">
                {finalScore >= 80
                  ? 'Luar biasa! Kamu memiliki insting pertahanan siber yang sangat tajam dan siap menjaga data pribadimu.'
                  : finalScore >= 60
                  ? 'Bagus! Namun tetap waspada terhadap modus social engineering dan tautan mencurigakan.'
                  : 'Perlu latihan lagi! Ingat prinsip jangan pernah membagikan password, OTP, atau klik link sembarangan.'}
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={handleRestartGame}
                  className="py-3 px-5 rounded-xl font-mono text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>ULANGI GAME</span>
                </button>
                <button
                  onClick={handleFinish}
                  className="py-3.5 px-8 rounded-full font-heading font-bold text-sm bg-white text-slate-950 hover:bg-cyan-50 active:scale-95 shadow-[0_0_25px_rgba(255,255,255,0.3)] flex items-center gap-2 cursor-pointer uppercase tracking-wider"
                >
                  <span>LANJUT KE 03 RESPECT</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            </div>
          )}

        </div>
      )}

      {/* Persistent Bottom Next Button for Learn Tab */}
      {activeTab === 'learn' && (
        <div className="mt-8 flex justify-end">
          <button
            onClick={() => setActiveTab('game')}
            className="py-3.5 px-8 rounded-full font-heading font-bold text-sm bg-white text-slate-950 hover:bg-amber-50 active:scale-95 shadow-[0_0_25px_rgba(255,255,255,0.3)] flex items-center gap-2 cursor-pointer uppercase tracking-wider"
          >
            <span>LANJUT KE GAME "AMAN ATAU BAHAYA?"</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      )}

    </div>
  );
};
