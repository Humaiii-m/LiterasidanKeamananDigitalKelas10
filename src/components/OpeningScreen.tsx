import React, { useState } from 'react';
import {
  Shield,
  Smartphone,
  Laptop,
  MessageSquare,
  Share2,
  Cloud,
  Lock,
  Users,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';

interface OpeningScreenProps {
  onStartMission: (name: string, studentClass: string) => void;
  savedName: string;
  savedClass: string;
}

export const OpeningScreen: React.FC<OpeningScreenProps> = ({
  onStartMission,
  savedName,
  savedClass,
}) => {
  const [name, setName] = useState(savedName || '');
  const [studentClass, setStudentClass] = useState(savedClass || '10-A');

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    onStartMission(name.trim() || 'Siswa Kelas 10', studentClass.trim() || 'Kelas 10');
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-hidden">
      {/* Ambient background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-20 right-10 w-80 h-80 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-5xl mx-auto">
        {/* Main Hero Command Card */}
        <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/80 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl relative">
          
          {/* Top Simulation Mode Label */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-cyan-600 border border-cyan-400/50 text-white text-[10px] font-mono font-bold px-4 py-1 rounded-full uppercase tracking-widest shadow-[0_0_15px_rgba(6,182,212,0.4)]">
            MISSION BRIEFING & PORTAL
          </div>

          {/* Header Tag */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6 text-center mt-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.15)]">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              INTERACTIVE MISSION SIMULATION
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-mono font-bold bg-slate-800/80 text-slate-300 border border-slate-700">
              KURIKULUM INFORMATIKA SMA KELAS 10
            </span>
          </div>

          {/* Title & Subtitle */}
          <div className="text-center max-w-3xl mx-auto mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.5)] mb-4 text-slate-950 font-bold">
              <Shield className="w-9 h-9 text-slate-950 stroke-[2.5]" />
            </div>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
              DIGITAL{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-300">
                CITIZEN
              </span>
            </h1>
            <p className="mt-3 text-lg sm:text-xl font-medium text-slate-300">
              Cerdas, Aman, dan Beretika di Dunia Digital
            </p>
            <div className="mt-4 p-4 rounded-2xl bg-slate-950/60 border border-cyan-800/40 text-cyan-200 text-sm sm:text-base font-medium max-w-xl mx-auto shadow-[inset_0_0_10px_rgba(6,182,212,0.1)]">
              <p className="font-mono text-xs text-cyan-400 tracking-wider mb-1">MISSION PROMPT:</p>
              "Seberapa siap kamu menjadi warga digital yang cerdas dan bertanggung jawab?"
            </div>
          </div>

          {/* Gamified Mission Flow Visual Nodes */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
            {[
              { num: '01', title: 'EXPLORE', desc: 'Literasi Kritis', icon: Laptop, color: 'border-cyan-500/30 bg-cyan-950/20 text-cyan-300 hover:border-cyan-400' },
              { num: '02', title: 'PROTECT', desc: 'Keamanan Data', icon: Lock, color: 'border-amber-500/30 bg-amber-950/20 text-amber-300 hover:border-amber-400' },
              { num: '03', title: 'RESPECT', desc: 'Etika & Netiket', icon: MessageSquare, color: 'border-rose-500/30 bg-rose-950/20 text-rose-300 hover:border-rose-400' },
              { num: '04', title: 'COLLABORATE', desc: 'Kerja Tim Digital', icon: Users, color: 'border-purple-500/30 bg-purple-950/20 text-purple-300 hover:border-purple-400' },
              { num: '05', title: 'CHALLENGE', desc: '15 Quiz Misi', icon: Shield, color: 'border-emerald-500/30 bg-emerald-950/20 text-emerald-300 hover:border-emerald-400' },
              { num: '06', title: 'REFLECT', desc: 'Janji Digital', icon: Sparkles, color: 'border-cyan-500/30 bg-cyan-950/20 text-cyan-300 hover:border-cyan-400' },
            ].map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.num}
                  className={`p-3 rounded-2xl border ${node.color} flex flex-col items-center text-center transition-all hover:scale-105 backdrop-blur-sm`}
                >
                  <div className="w-8 h-8 rounded-xl bg-slate-900/90 border border-slate-700/60 flex items-center justify-center mb-1.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-mono font-bold text-slate-400">{node.num}</span>
                  <span className="text-xs font-heading font-extrabold text-slate-100">{node.title}</span>
                  <span className="text-[10px] text-slate-400 leading-tight mt-0.5">{node.desc}</span>
                </div>
              );
            })}
          </div>

          {/* Student Profile Input & Start Button Form */}
          <form onSubmit={handleStart} className="max-w-md mx-auto bg-slate-950/80 border border-slate-800 p-6 rounded-2xl shadow-xl">
            <div className="text-center mb-4">
              <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest block mb-1">
                STUDENT CREDENTIALS
              </span>
              <h3 className="font-heading font-bold text-sm text-slate-200">
                Lengkapi Profil Misi (Opsional)
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Nama akan dicantumkan di Sertifikat & Hasil Refleksi Akhir
              </p>
            </div>

            <div className="space-y-3 mb-5">
              <div>
                <label className="block text-xs font-mono font-semibold text-slate-300 mb-1">
                  NAMA SISWA:
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Muhammad Raihan / Siti Azzahra"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 placeholder:text-slate-500 transition-all font-sans"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold text-slate-300 mb-1">
                  KELAS SMA:
                </label>
                <input
                  type="text"
                  value={studentClass}
                  onChange={(e) => setStudentClass(e.target.value)}
                  placeholder="Contoh: X IPA 1 / X-4"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 placeholder:text-slate-500 transition-all font-sans"
                />
              </div>
            </div>

            {/* Main Action Button in Immersive Theme */}
            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-full font-heading font-bold text-sm bg-white text-slate-950 hover:bg-cyan-50 active:scale-95 shadow-[0_0_25px_rgba(255,255,255,0.3)] transition-all flex items-center justify-center gap-2 group cursor-pointer tracking-wider uppercase"
            >
              <span>MULAI MISI DIGITAL</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform stroke-[2.5]" />
            </button>
          </form>

          {/* Quick learning highlights */}
          <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-mono">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Simulasi Interaktif
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              Studi Kasus Kehidupan Nyata
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-indigo-400" />
              Sertifikat Digital Warga Digital
            </span>
          </div>

        </div>
      </div>
    </div>
  );
};
