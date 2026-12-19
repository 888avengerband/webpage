import React from 'react';
import {
  Music,
  Clock,
  ArrowRight,
  BookOpen,
  Award,
  Users,
} from 'lucide-react';
import { SquadronCrest } from './SquadronCrest';

interface SplashPageProps {
  onGoToLogin: () => void;
}

export const SplashPage: React.FC<SplashPageProps> = ({ onGoToLogin }) => {
  return (
    <div id="top" className="min-h-screen bg-[#d9efff] text-slate-900 flex flex-col font-body [&_.text-white]:!text-[#102a43]">
      <header className="w-full bg-[#c5e5fa]/90 backdrop-blur-xl border-b border-sky-300/60 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center">
            <SquadronCrest size="sm" />
          </div>
          <button
            onClick={onGoToLogin}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071629] font-bold text-xs transition-all shadow-lg shadow-amber-400/20"
          >
            <span>Cadet Portal Login</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      <main className="relative flex-1 w-full overflow-hidden bg-[radial-gradient(ellipse_at_top,_#f4fbff_0%,_#d9efff_48%,_#b9def7_100%)]"><div className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{backgroundImage:'linear-gradient(rgba(30,64,100,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(30,64,100,.35) 1px,transparent 1px)',backgroundSize:'44px 44px'}} /><div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 flex flex-col items-center text-center">
        <div className="mb-7 p-5 sm:p-6 rounded-[2rem] bg-white/55 border border-white/70 shadow-2xl shadow-sky-900/10 backdrop-blur-sm">
          <SquadronCrest size="xl" showMotto={false} />
        </div>

        <h1 className="font-heading text-4xl sm:text-7xl font-black text-[#102a43] tracking-tight leading-[1.05] max-w-3xl drop-shadow-xl">
          Phantom Flight
        </h1>

        <p className="mt-5 text-slate-700 text-sm sm:text-lg leading-relaxed max-w-2xl font-body">
          Your squadron’s central hub for band life — music, rehearsals, attendance, and member resources, all in one place.
        </p>

        <div className="mt-7">
          <button
            onClick={onGoToLogin}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071629] font-extrabold text-sm shadow-xl shadow-amber-400/20 transition-all hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <Music className="w-4 h-4" />
            <span>Enter Cadet Band Portal</span>
            <ArrowRight className="w-4 h-4 ml-0.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16 w-full text-left">
          <div className="p-6 sm:p-7 rounded-2xl bg-white/65 border border-white/80 shadow-xl shadow-sky-900/10 backdrop-blur-md hover:bg-white/85 hover:border-amber-300/60 hover:-translate-y-1 transition-all">
            <div className="w-11 h-11 rounded-xl bg-amber-400/10 border border-amber-300/20 text-amber-300 flex items-center justify-center mb-5">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#102a43] text-sm">Parade & Rehearsals</h3>
            <p className="text-xs text-slate-700 mt-2 leading-relaxed">
              Parade: 18:30 – 21:15 hrs · Band: 18:30 – 21:00 hrs (Tuesdays & Wednesdays during the training year).
            </p>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-white/[0.06] border border-white/10 shadow-xl shadow-black/10 backdrop-blur-md hover:bg-white/[0.09] hover:border-amber-300/40 hover:-translate-y-1 transition-all">
            <div className="w-11 h-11 rounded-xl bg-amber-400/10 border border-amber-300/20 text-amber-300 flex items-center justify-center mb-5">
              <Music className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#102a43] text-sm">Cadet Band Portal</h3>
            <p className="text-xs text-slate-700 mt-2 leading-relaxed">
              Direct access to assigned instrument parts, scores, PDF preview, and downloads.
            </p>
            <div className="mt-5 pt-4 border-t border-white/10 text-[10px] text-slate-600 font-mono flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>Woodwinds · Brass · Percussion</span>
            </div>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-white/[0.06] border border-white/10 shadow-xl shadow-black/10 backdrop-blur-md hover:bg-white/[0.09] hover:border-amber-300/40 hover:-translate-y-1 transition-all">
            <div className="w-11 h-11 rounded-xl bg-amber-400/10 border border-amber-300/20 text-amber-300 flex items-center justify-center mb-5">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#102a43] text-sm">Phantom Flight Excellence</h3>
            <p className="text-xs text-slate-700 mt-2 leading-relaxed">
              Ceremonial drill, musical performance, and leadership through teamwork.
            </p>
            <div className="mt-5 pt-4 border-t border-white/10 text-[10px] text-slate-700 font-mono flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>Royal Canadian Air Cadets</span>
            </div>
          </div>
        </div>
      </div></main>

      <footer className="w-full bg-[#b9def7] border-t border-sky-300/60 text-[#102a43]">
        <div className="h-1 w-full bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-9 sm:py-11">
          <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-8 md:gap-12">
            <div>
              <div className="flex items-center">
                <SquadronCrest size="lg" />
              </div>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#365570]">
                Excellence through music, teamwork and dedication.
              </p>
            </div>

            <div>
              <h2 className="text-xs font-extrabold tracking-[0.16em] text-[#102a43] uppercase">
                Policies & Information
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3 text-sm text-[#365570]">
                <a href="/privacy" className="hover:text-[#102a43] hover:underline underline-offset-4 transition-colors">Privacy Policy</a>
                <a href="/terms" className="hover:text-[#102a43] hover:underline underline-offset-4 transition-colors">Terms of Use</a>
                <a href="/accessibility" className="hover:text-[#102a43] hover:underline underline-offset-4 transition-colors">Accessibility Statement</a>
                <a href="/disclaimer" className="hover:text-[#102a43] hover:underline underline-offset-4 transition-colors">Website Disclaimer</a>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-sky-400/50 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="space-y-1.5 text-[11px] leading-relaxed text-[#365570]">
              <p>© {new Date().getFullYear()} Phantom Flight. All rights reserved.</p>
              <p>Portal Version 1.0.0 <span className="mx-1.5 text-[#789bb8]">·</span> Last updated December 19, 2026</p>
              <p className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Website status: Online
              </p>
            </div>
            <a
              href="#top"
              className="inline-flex items-center gap-2 self-start sm:self-auto text-xs font-bold text-[#102a43] hover:text-[#365570] transition-colors"
            >
              Back to top
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
