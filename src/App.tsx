import React, { useState, useEffect } from 'react';
import { MissionStep, ReflectionData, CategoryScore, Badge } from './types';
import { BADGES } from './data/learningContent';
import { NavbarHud } from './components/NavbarHud';
import { OpeningScreen } from './components/OpeningScreen';
import { VideoIntro } from './components/VideoIntro';
import { ModuleExplore } from './components/ModuleExplore';
import { ModuleProtect } from './components/ModuleProtect';
import { ModuleRespect } from './components/ModuleRespect';
import { ModuleCollaborate } from './components/ModuleCollaborate';
import { ModuleChallenge } from './components/ModuleChallenge';
import { ModuleReflect } from './components/ModuleReflect';

const STORAGE_KEY = 'digital_citizen_class10_state_v1';

export default function App() {
  const [currentStep, setCurrentStep] = useState<MissionStep>('welcome');
  const [unlockedSteps, setUnlockedSteps] = useState<MissionStep[]>(['welcome']);
  const [completedSteps, setCompletedSteps] = useState<MissionStep[]>([]);
  const [studentName, setStudentName] = useState<string>('');
  const [studentClass, setStudentClass] = useState<string>('10-A');
  const [securityScore, setSecurityScore] = useState<number>(0);
  const [challengeScore, setChallengeScore] = useState<number>(0);
  const [categoryScores, setCategoryScores] = useState<CategoryScore>({
    literacy: 0,
    security: 0,
    ethics: 0,
    collaboration: 0,
  });
  const [reflectionData, setReflectionData] = useState<ReflectionData>({
    studentName: '',
    studentClass: '',
    habitChange: '',
    mostImportantPillar: '',
    pastExperience: '',
    digitalPromise: '',
  });

  // Load saved state from localStorage on startup
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.currentStep) setCurrentStep(parsed.currentStep);
        if (parsed.unlockedSteps) setUnlockedSteps(parsed.unlockedSteps);
        if (parsed.completedSteps) setCompletedSteps(parsed.completedSteps);
        if (parsed.studentName) setStudentName(parsed.studentName);
        if (parsed.studentClass) setStudentClass(parsed.studentClass);
        if (parsed.securityScore) setSecurityScore(parsed.securityScore);
        if (parsed.challengeScore) setChallengeScore(parsed.challengeScore);
        if (parsed.categoryScores) setCategoryScores(parsed.categoryScores);
        if (parsed.reflectionData) setReflectionData(parsed.reflectionData);
      }
    } catch {
      // Ignore parse error
    }
  }, []);

  // Sync state to localStorage
  useEffect(() => {
    try {
      const stateToSave = {
        currentStep,
        unlockedSteps,
        completedSteps,
        studentName,
        studentClass,
        securityScore,
        challengeScore,
        categoryScores,
        reflectionData,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
    } catch {
      // Ignore storage error
    }
  }, [
    currentStep,
    unlockedSteps,
    completedSteps,
    studentName,
    studentClass,
    securityScore,
    challengeScore,
    categoryScores,
    reflectionData,
  ]);

  const unlockNextStep = (completedStep: MissionStep, nextStep: MissionStep) => {
    setCompletedSteps((prev) => (prev.includes(completedStep) ? prev : [...prev, completedStep]));
    setUnlockedSteps((prev) => (prev.includes(nextStep) ? prev : [...prev, nextStep]));
    setCurrentStep(nextStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartMission = (name: string, cls: string) => {
    setStudentName(name);
    setStudentClass(cls);
    unlockNextStep('welcome', 'video_intro');
  };

  const handleCompleteVideoIntro = () => {
    unlockNextStep('video_intro', 'explore');
  };

  const handleCompleteExplore = () => {
    unlockNextStep('explore', 'protect');
  };

  const handleCompleteProtect = (secScore: number) => {
    setSecurityScore(secScore);
    unlockNextStep('protect', 'respect');
  };

  const handleCompleteRespect = () => {
    unlockNextStep('respect', 'collaborate');
  };

  const handleCompleteCollaborate = () => {
    unlockNextStep('collaborate', 'challenge');
  };

  const handleCompleteChallenge = (score: number, catScores: CategoryScore) => {
    setChallengeScore(score);
    setCategoryScores(catScores);
    unlockNextStep('challenge', 'reflect');
  };

  const handleSaveReflection = (refData: ReflectionData) => {
    setReflectionData(refData);
    setCompletedSteps((prev) => (prev.includes('reflect') ? prev : [...prev, 'reflect']));
  };

  const handleResetAll = () => {
    if (window.confirm('Apakah kamu yakin ingin mengulang misi pembelajaran dari awal?')) {
      localStorage.removeItem(STORAGE_KEY);
      setCurrentStep('welcome');
      setUnlockedSteps(['welcome']);
      setCompletedSteps([]);
      setSecurityScore(0);
      setChallengeScore(0);
      setCategoryScores({ literacy: 0, security: 0, ethics: 0, collaboration: 0 });
      setReflectionData({
        studentName: '',
        studentClass: '',
        habitChange: '',
        mostImportantPillar: '',
        pastExperience: '',
        digitalPromise: '',
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Calculate earned badges based on completed steps
  const earnedBadges = BADGES.filter((b) => completedSteps.includes(b.earnedAtStep));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-slate-950 relative overflow-x-hidden">
      {/* Background Animated Cyber Grid */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-15"
        style={{
          backgroundImage: 'radial-gradient(#22d3ee 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Subtle top ambient glow orbs */}
      <div className="fixed -top-40 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="fixed top-1/3 -right-40 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Sticky Mission HUD */}
      <div className="relative z-50">
        <NavbarHud
          currentStep={currentStep}
          unlockedSteps={unlockedSteps}
          completedSteps={completedSteps}
          onNavigate={(step) => {
            if (unlockedSteps.includes(step)) {
              setCurrentStep(step);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          onReset={handleResetAll}
          earnedBadges={earnedBadges}
          studentName={studentName}
        />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full pb-16 relative z-10">
        {currentStep === 'welcome' && (
          <OpeningScreen
            onStartMission={handleStartMission}
            savedName={studentName}
            savedClass={studentClass}
          />
        )}

        {currentStep === 'video_intro' && (
          <VideoIntro onComplete={handleCompleteVideoIntro} />
        )}

        {currentStep === 'explore' && (
          <ModuleExplore onComplete={handleCompleteExplore} />
        )}

        {currentStep === 'protect' && (
          <ModuleProtect
            onComplete={handleCompleteProtect}
            savedScore={securityScore}
          />
        )}

        {currentStep === 'respect' && (
          <ModuleRespect onComplete={handleCompleteRespect} />
        )}

        {currentStep === 'collaborate' && (
          <ModuleCollaborate onComplete={handleCompleteCollaborate} />
        )}

        {currentStep === 'challenge' && (
          <ModuleChallenge
            onComplete={handleCompleteChallenge}
            savedScore={challengeScore}
          />
        )}

        {currentStep === 'reflect' && (
          <ModuleReflect
            studentName={studentName}
            studentClass={studentClass}
            challengeScore={challengeScore}
            securityScore={securityScore}
            categoryScores={categoryScores}
            savedReflection={reflectionData}
            earnedBadges={earnedBadges}
            onSaveReflection={handleSaveReflection}
            onRestartAll={handleResetAll}
          />
        )}
      </main>

      {/* Subtle Footer */}
      <footer className="w-full bg-slate-950/90 backdrop-blur-md border-t border-slate-800/80 py-4 text-center text-xs text-slate-500 relative z-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#22d3ee]" />
            <span className="text-slate-400">DIGITAL CITIZEN HUB • SMA KELAS 10</span>
          </div>
          <span className="text-cyan-500/80 text-[11px]">CERDAS • AMAN • BERETIKA • KOLABORATIF</span>
        </div>
      </footer>
    </div>
  );
}
