import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Play,
  HelpCircle,
  Film,
  Shield,
} from 'lucide-react';

interface VideoIntroProps {
  onComplete: () => void;
}

const YOUTUBE_VIDEO_ID = 'RqKrQxS3ljQ';
const YOUTUBE_EMBED_URL = `https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?rel=0&modestbranding=1`;

const INTRO_OPTIONS = [
  {
    id: 'keamanan',
    label: 'A. Keamanan Akun & Data Pribadi',
    desc: 'Tidak sembarangan membagikan kata sandi, OTP, serta waspada terhadap link mencurigakan.',
  },
  {
    id: 'etika',
    label: 'B. Etika & Kesopanan Berinteraksi',
    desc: 'Menghargai orang lain, tidak menyebarkan foto tanpa izin, dan menghindari komentar negatif/cyberbullying.',
  },
  {
    id: 'tanggung_jawab',
    label: 'C. Kerja Sama & Tanggung Jawab Digital',
    desc: 'Berkomunikasi secara jelas, saling mendukung dalam tugas kelompok, dan tidak lepas tangan.',
  },
  {
    id: 'semua_benar',
    label: 'D. Semua Hal di Atas (Keamanan, Etika, & Kerja Sama)',
    desc: 'Ketiganya saling melengkapi agar kita bisa menjadi warga digital yang cerdas dan bertanggung jawab.',
  },
];

export const VideoIntro: React.FC<VideoIntroProps> = ({ onComplete }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const handleAnswerSelect = (optionId: string) => {
    setSelectedAnswer(optionId);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Section Title Header */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 mb-3 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
          <Film className="w-3.5 h-3.5 text-cyan-400" />
          SEBELUM KITA MULAI
        </div>
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
          SEBELUM KITA MULAI
        </h1>
        <p className="mt-2 text-slate-300 text-sm sm:text-base font-sans">
          Sebelum masuk ke misi, yuk lihat video berikut dan perhatikan situasi yang terjadi di dalamnya.
        </p>
      </div>

      {/* Main Responsive YouTube Video Player Card */}
      <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/80 rounded-3xl overflow-hidden shadow-2xl mb-8 relative">
        
        {/* Top Video Player Status Bar */}
        <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block shadow-[0_0_6px_#f43f5e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block shadow-[0_0_6px_#f59e0b]" />
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 inline-block shadow-[0_0_6px_#06b6d4]" />
            <span className="ml-2 text-xs font-mono font-bold text-slate-300 tracking-wider">
              VIDEO PENGANTAR // DIGITAL CITIZENSHIP
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-cyan-400">
            <Play className="w-3.5 h-3.5 fill-cyan-400" />
            <span>SIAP DITONTON</span>
          </div>
        </div>

        {/* Responsive YouTube Embed Container */}
        <div className="relative w-full aspect-video bg-black">
          <iframe
            className="absolute inset-0 w-full h-full border-0"
            src={YOUTUBE_EMBED_URL}
            title="Video Pengantar Pembelajaran Digital Citizenship"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {/* Video Footer Note */}
        <div className="p-4 bg-slate-950/70 border-t border-slate-800/80 text-xs text-slate-400 flex items-center justify-between flex-wrap gap-2">
          <span className="flex items-center gap-1.5 font-sans">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            Tonton videonya sampai selesai untuk memahami berbagai dinamika di dunia maya.
          </span>
          <span className="font-mono text-slate-500 text-[11px]">HD • YOUTUBE PLAYER</span>
        </div>
      </div>

      {/* Debriefing & Reflection Question Section */}
      <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
        <div className="flex items-center gap-2 text-cyan-400 font-mono font-bold text-xs uppercase tracking-widest mb-2">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>SUDAH SELESAI MENONTON?</span>
        </div>
        
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-white mb-2">
          Menurutmu, apa yang harus diperhatikan ketika kita menggunakan teknologi dan berinteraksi di dunia digital?
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 mb-6 font-sans">
          Pilih salah satu jawaban yang menurutmu paling mewakili pemahamanmu setelah menonton video di atas.
        </p>

        {/* Options Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {INTRO_OPTIONS.map((opt) => {
            const isSelected = selectedAnswer === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => handleAnswerSelect(opt.id)}
                className={`p-4 sm:p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-cyan-500/10 border-cyan-400 ring-1 ring-cyan-400 text-white shadow-[0_0_20px_rgba(6,182,212,0.2)]'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-300 hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <span className="font-bold text-sm text-slate-100">{opt.label}</span>
                  {isSelected && <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" />}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">{opt.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Feedback Display */}
        {selectedAnswer && (
          <div className="p-5 rounded-2xl bg-cyan-950/40 border border-cyan-500/40 mb-6 shadow-[0_0_15px_rgba(6,182,212,0.15)] animate-fade-in">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm text-cyan-300 mb-1 font-heading">
                  {selectedAnswer === 'semua_benar'
                    ? 'Tepat Sekali! Analisis Kamu Sangat Lengkap'
                    : 'Pilihan Bagus! Namun ada gambaran yang lebih luas'}
                </h4>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                  Dunia digital membutuhkan perpaduan yang seimbang antara <strong>keamanan data</strong> (agar akunmu tidak diretas), <strong>etika dan empati</strong> (agar interaksimu santun), serta <strong>kerja sama yang sehat</strong>. Yuk, kita mulai petualangan untuk menguasai semuanya di misi berikutnya!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Next Action Button */}
        <div className="flex justify-end">
          <button
            disabled={!selectedAnswer}
            onClick={onComplete}
            className={`py-3.5 px-8 rounded-full font-heading font-bold text-sm flex items-center gap-2 transition-all uppercase tracking-wider ${
              selectedAnswer
                ? 'bg-white text-slate-950 hover:bg-cyan-50 shadow-[0_0_25px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95 cursor-pointer'
                : 'bg-slate-800 text-slate-600 border border-slate-800 cursor-not-allowed'
            }`}
          >
            <span>LANJUT KE 01 EXPLORE</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

      </div>
    </div>
  );
};
