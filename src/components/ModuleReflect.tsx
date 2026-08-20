import React, { useState } from 'react';
import {
  Sparkles,
  HeartHandshake,
  CheckCircle2,
  RotateCcw,
  Award,
  Copy,
  Printer,
  Share2,
  FileCheck,
  Send,
  BookOpen,
  Shield,
  Users,
} from 'lucide-react';
import { ReflectionData, CategoryScore, Badge } from '../types';
import confetti from 'canvas-confetti';

interface ModuleReflectProps {
  studentName: string;
  studentClass: string;
  challengeScore: number;
  securityScore: number;
  categoryScores: CategoryScore;
  savedReflection: ReflectionData;
  earnedBadges: Badge[];
  onSaveReflection: (data: ReflectionData) => void;
  onRestartAll: () => void;
}

export const ModuleReflect: React.FC<ModuleReflectProps> = ({
  studentName,
  studentClass,
  challengeScore,
  securityScore,
  categoryScores,
  savedReflection,
  earnedBadges,
  onSaveReflection,
  onRestartAll,
}) => {
  const [habitChange, setHabitChange] = useState(savedReflection.habitChange || '');
  const [mostImportantPillar, setMostImportantPillar] = useState(savedReflection.mostImportantPillar || '');
  const [pastExperience, setPastExperience] = useState(savedReflection.pastExperience || '');
  const [digitalPromise, setDigitalPromise] = useState(
    savedReflection.digitalPromise ||
      'Mulai hari ini, saya akan selalu memeriksa kebenaran informasi sebelum membagikannya, melindungi data pribadi dan OTP saya, serta bersikap sopan dan menghargai privasi teman di dunia digital.'
  );

  const [isSaved, setIsSaved] = useState(!!savedReflection.completedAt);
  const [copySuccess, setCopySuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data: ReflectionData = {
      studentName: studentName || 'Siswa Kelas 10',
      studentClass: studentClass || 'Kelas 10',
      habitChange: habitChange.trim() || 'Lebih berhati-hati dalam membagikan informasi dan foto di media sosial.',
      mostImportantPillar: mostImportantPillar.trim() || 'Keamanan dan etika digital, karena melindungi diri dan orang lain adalah hal utama.',
      pastExperience: pastExperience.trim() || 'Pernah mengklik link sembarangan, sekarang akan selalu memverifikasi sumbernya.',
      digitalPromise: digitalPromise.trim() || 'Menjadi warga digital yang cerdas, aman, dan beretika.',
      completedAt: new Date().toLocaleDateString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    };

    onSaveReflection(data);
    setIsSaved(true);

    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.4 },
    });
  };

  const handleCopySummary = () => {
    const text = `
📜 LEMBAR REFLEKSI DIGITAL CITIZEN — KELAS 10
========================================
👤 Nama Siswa: ${studentName || 'Siswa Kelas 10'} (${studentClass || 'Kelas 10'})
🏆 Skor Akhir Quiz: ${challengeScore}%
🛡️ Skor Keamanan Digital: ${securityScore}/100
📅 Tanggal: ${savedReflection.completedAt || new Date().toLocaleDateString('id-ID')}

1. Kebiasaan yang ingin diubah:
"${habitChange}"

2. Dimensi paling penting & alasannya:
"${mostImportantPillar}"

3. Pengalaman & komitmen perbaikan:
"${pastExperience}"

🌟 JANJI WARGA DIGITAL (DIGITAL PROMISE):
"${digitalPromise}"

"Teknologi adalah alat. Cara kamu menggunakannya menunjukkan siapa dirimu."
========================================
    `.trim();

    navigator.clipboard.writeText(text);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Module Title Header */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 mb-3 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          06 // REFLECT
        </div>
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
          06 — REFLECT
        </h1>
        <p className="mt-2 text-slate-300 text-sm sm:text-base font-sans">
          Sebelum selesai, yuk lihat kembali perjalananmu.
        </p>
      </div>

      {!isSaved ? (
        /* REFLECTION FORM */
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Friendly Introduction Callout */}
          <div className="p-5 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 text-center shadow-lg">
            <h3 className="font-heading font-bold text-base sm:text-lg text-cyan-200">
              Sudah sampai di akhir perjalanan.
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 font-sans">
              Sekarang, coba pikirkan kembali apa yang sudah kamu pelajari.
            </p>
          </div>

          {/* Question 1 */}
          <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/80 rounded-3xl p-6 shadow-2xl relative">
            <div className="flex items-center gap-2 text-cyan-400 font-mono font-bold text-xs uppercase tracking-widest mb-2">
              <BookOpen className="w-4 h-4" />
              <span>PERTANYAAN 01</span>
            </div>
            <label className="block font-heading font-extrabold text-base sm:text-lg text-white mb-2">
              Setelah mempelajari literasi digital, kebiasaan digital apa yang ingin kamu ubah?
            </label>
            <p className="text-xs text-slate-400 mb-3 font-sans">
              Contoh: memeriksa kebenaran info sebelum forward, tidak mudah membagikan nomor HP, atau menyaring foto sebelum posting.
            </p>
            <textarea
              required
              rows={3}
              value={habitChange}
              onChange={(e) => setHabitChange(e.target.value)}
              placeholder="Tuliskan kebiasaan yang ingin kamu ubah..."
              className="w-full p-4 rounded-2xl bg-slate-950/80 border border-slate-700 text-white text-sm focus:outline-none focus:ring-1 focus:ring-cyan-400 focus:border-cyan-400 placeholder:text-slate-600 font-sans"
            />
          </div>

          {/* Question 2 */}
          <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/80 rounded-3xl p-6 shadow-2xl relative">
            <div className="flex items-center gap-2 text-amber-400 font-mono font-bold text-xs uppercase tracking-widest mb-2">
              <Shield className="w-4 h-4" />
              <span>PERTANYAAN 02</span>
            </div>
            <label className="block font-heading font-extrabold text-base sm:text-lg text-white mb-2">
              Dari keamanan, etika, dan kolaborasi digital, bagian mana yang menurutmu paling penting? Mengapa?
            </label>
            <p className="text-xs text-slate-400 mb-3 font-sans">
              Ceritakan alasan dan pandangan pribadimu.
            </p>
            <textarea
              required
              rows={3}
              value={mostImportantPillar}
              onChange={(e) => setMostImportantPillar(e.target.value)}
              placeholder="Tuliskan pandanganmu di sini..."
              className="w-full p-4 rounded-2xl bg-slate-950/80 border border-slate-700 text-white text-sm focus:outline-none focus:ring-1 focus:ring-amber-400 focus:border-amber-400 placeholder:text-slate-600 font-sans"
            />
          </div>

          {/* Question 3 */}
          <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/80 rounded-3xl p-6 shadow-2xl relative">
            <div className="flex items-center gap-2 text-rose-400 font-mono font-bold text-xs uppercase tracking-widest mb-2">
              <HeartHandshake className="w-4 h-4" />
              <span>PERTANYAAN 03</span>
            </div>
            <label className="block font-heading font-extrabold text-base sm:text-lg text-white mb-2">
              Pernahkah kamu melakukan sesuatu di dunia digital yang sekarang kamu sadari kurang tepat? Apa yang akan kamu lakukan berbeda?
            </label>
            <p className="text-xs text-slate-400 mb-3 font-sans">
              Jadikan pengalaman lalu sebagai pelajaran untuk langkah ke depan.
            </p>
            <textarea
              required
              rows={3}
              value={pastExperience}
              onChange={(e) => setPastExperience(e.target.value)}
              placeholder="Ceritakan pengalaman dan apa yang akan kamu lakukan berbeda..."
              className="w-full p-4 rounded-2xl bg-slate-950/80 border border-slate-700 text-white text-sm focus:outline-none focus:ring-1 focus:ring-rose-400 focus:border-rose-400 placeholder:text-slate-600 font-sans"
            />
          </div>

          {/* YOUR DIGITAL PROMISE */}
          <div className="bg-gradient-to-br from-indigo-950/80 via-slate-900/90 to-cyan-950/80 border border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
            <div className="flex items-center gap-2 text-cyan-400 font-mono font-bold text-xs uppercase tracking-widest mb-2">
              <Award className="w-4 h-4" />
              <span>YOUR DIGITAL PROMISE</span>
            </div>
            <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-white mb-2">
              YOUR DIGITAL PROMISE
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mb-4 font-sans">
              Tuliskan satu janji atau komitmenmu dalam menggunakan teknologi mulai hari ini.
            </p>

            <div className="p-4 rounded-2xl bg-slate-950/90 border border-cyan-800/50 shadow-inner">
              <span className="font-mono font-bold text-cyan-300 text-xs block mb-2 uppercase tracking-wider">
                "Mulai hari ini, saya akan..."
              </span>
              <textarea
                required
                rows={3}
                value={digitalPromise}
                onChange={(e) => setDigitalPromise(e.target.value)}
                placeholder="Mulai hari ini, saya akan..."
                className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:ring-1 focus:ring-cyan-400 focus:border-cyan-400 placeholder:text-slate-600 leading-relaxed font-sans"
              />
            </div>
          </div>

          {/* Submit Action */}
          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="py-4 px-10 rounded-full font-heading font-bold text-sm bg-white text-slate-950 hover:bg-cyan-50 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.35)] flex items-center gap-2 cursor-pointer uppercase tracking-wider"
            >
              <Send className="w-4 h-4 stroke-[2.5]" />
              <span>SIMPAN REFLEKSI</span>
            </button>
          </div>

        </form>
      ) : (
        /* MISSION COMPLETE SYNTHESIS & CERTIFICATE VIEW */
        <div className="space-y-8 animate-fade-in">
          
          {/* Main Success Hero */}
          <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/80 rounded-3xl p-8 sm:p-12 shadow-2xl text-center relative overflow-hidden">
            <div className="w-20 h-20 rounded-3xl bg-cyan-500 shadow-[0_0_25px_rgba(6,182,212,0.5)] flex items-center justify-center mx-auto mb-6 text-slate-950">
              <Sparkles className="w-10 h-10 text-slate-950 stroke-[2.5] animate-pulse" />
            </div>

            <span className="px-4 py-1.5 rounded-full text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 inline-block mb-3">
              MISSION ACCOMPLISHED // SYSTEM STATUS: CERTIFIED
            </span>

            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              SELAMAT, KAMU ADALAH WARGA DIGITAL SEJATI!
            </h2>

            <div className="max-w-xl mx-auto my-6 p-5 rounded-2xl bg-indigo-950/60 border border-indigo-700/50 shadow-inner">
              <p className="font-heading font-bold text-lg text-cyan-200 italic leading-relaxed">
                "Teknologi adalah alat. Cara kamu menggunakannya menunjukkan siapa dirimu."
              </p>
            </div>

            <p className="text-slate-300 text-sm max-w-lg mx-auto font-sans">
              Kamu telah menyelesaikan seluruh tahapan: <strong>Explore</strong>, <strong>Protect</strong>, <strong>Respect</strong>, <strong>Collaborate</strong>, <strong>Challenge</strong>, dan <strong>Reflect</strong>.
            </p>

            {/* Quick Summary Action Bar */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={handleCopySummary}
                className="py-3 px-5 rounded-xl font-mono text-xs font-bold bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-600/25 flex items-center gap-2 cursor-pointer"
              >
                <Copy className="w-4 h-4" />
                <span>{copySuccess ? 'TERIKRAR DI CLIPBOARD!' : 'SALIN HASIL REFLEKSI'}</span>
              </button>

              <button
                onClick={handlePrint}
                className="py-3 px-5 rounded-xl font-mono text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>CETAK / SIMPAN PDF</span>
              </button>

              <button
                onClick={() => setIsSaved(false)}
                className="py-3 px-4 rounded-xl font-mono text-xs font-bold bg-slate-900 hover:bg-slate-800 text-slate-400 border border-slate-800 cursor-pointer"
              >
                EDIT REFLEKSI
              </button>
            </div>
          </div>

          {/* Printable Student Digital Badge & Certificate Card */}
          <div className="bg-slate-950/90 border-2 border-indigo-500/40 rounded-3xl p-6 sm:p-10 shadow-2xl relative">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div>
                <span className="text-xs font-mono font-bold text-cyan-400 tracking-widest uppercase">
                  SERTIFIKAT KELULUSAN MISI
                </span>
                <h3 className="font-heading font-extrabold text-2xl text-white mt-0.5">
                  DIGITAL CITIZEN CERTIFICATE
                </h3>
              </div>
              <div className="text-left sm:text-right">
                <span className="text-xs font-mono text-slate-400 block uppercase">Diberikan kepada:</span>
                <span className="font-heading font-extrabold text-lg text-emerald-400">
                  {studentName || 'Siswa Kelas 10'}
                </span>
                <span className="text-xs font-mono text-slate-400 block">{studentClass || 'Kelas 10 SMA'}</span>
              </div>
            </div>

            {/* Scorecard Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6 font-mono">
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-[11px] text-slate-400 block uppercase">Quiz Challenge</span>
                <span className="font-heading font-extrabold text-lg text-cyan-300">{challengeScore}%</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-[11px] text-slate-400 block uppercase">Security Score</span>
                <span className="font-heading font-extrabold text-lg text-amber-300">{securityScore}/100</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-[11px] text-slate-400 block uppercase">Etika & Empati</span>
                <span className="font-heading font-extrabold text-lg text-rose-300">{categoryScores.ethics || 100}%</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-[11px] text-slate-400 block uppercase">Kolaborasi Tim</span>
                <span className="font-heading font-extrabold text-lg text-purple-300">{categoryScores.collaboration || 100}%</span>
              </div>
            </div>

            {/* Student Promise Box */}
            <div className="p-5 rounded-2xl bg-indigo-950/40 border border-indigo-800/40 mb-6">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider block mb-1">
                🌟 IKRAR WARGA DIGITAL:
              </span>
              <p className="text-sm text-slate-100 italic leading-relaxed font-sans">
                "{digitalPromise}"
              </p>
            </div>

            {/* Reflection Answers Summary */}
            <div className="space-y-3 text-xs text-slate-300 pt-2 border-t border-slate-800 font-sans">
              <p>
                <strong className="text-cyan-300">Komitmen Perubahan:</strong> {habitChange}
              </p>
              <p>
                <strong className="text-amber-300">Pilar Prioritas:</strong> {mostImportantPillar}
              </p>
              <p>
                <strong className="text-rose-300">Refleksi Pengalaman:</strong> {pastExperience}
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-500">
              <span>Kurikulum Informatika SMA • Digital Citizenship</span>
              <span>Diselesaikan pada: {savedReflection.completedAt || new Date().toLocaleDateString('id-ID')}</span>
            </div>

          </div>

          {/* Bottom Navigation */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={onRestartAll}
              className="py-3 px-6 rounded-full font-mono text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>ULANGI PEMBELAJARAN</span>
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
