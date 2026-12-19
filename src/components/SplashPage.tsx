import React from 'react';
import {
  Music,
  Clock,
  ArrowRight,
  Shield,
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
    <div className="min-h-screen bg-[#071629] text-slate-100 flex flex-col font-body">
      <header className="w-full bg-[#081a30]/90 backdrop-blur-xl border-b border-white/10 sticky top-0 z-30">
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

      <main className="relative flex-1 w-full overflow-hidden bg-[radial-gradient(ellipse_at_top,_#17365b_0%,_#0b203a_42%,_#071629_78%)]"><div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{backgroundImage:'linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)',backgroundSize:'44px 44px'}} /><div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 flex flex-col items-center text-center">
        <div className="mb-7 p-5 sm:p-6 rounded-[2rem] bg-white/5 border border-white/10 shadow-2xl shadow-black/20 backdrop-blur-sm">
          <SquadronCrest size="xl" showMotto={false} />
        </div>

        <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-400/10 border border-amber-300/30 text-amber-200 text-[10px] sm:text-xs font-mono font-bold tracking-[0.16em] mb-5">
          <Shield className="w-3.5 h-3.5 text-amber-300" />
          <span>ROYAL CANADIAN AIR CADETS</span>
        </div>

        <h1 className="font-heading text-4xl sm:text-7xl font-black tracking-tight leading-[1.05] max-w-3xl drop-shadow-xl">
          <span className="text-white">Phantom</span>{' '}<span className="text-amber-400">Flight</span>
        </h1>

        <p className="mt-5 text-slate-300 text-sm sm:text-lg leading-relaxed max-w-2xl font-body">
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
          <div className="p-6 sm:p-7 rounded-2xl bg-white/[0.06] border border-white/10 shadow-xl shadow-black/10 backdrop-blur-md hover:bg-white/[0.09] hover:border-amber-300/40 hover:-translate-y-1 transition-all">
            <div className="w-11 h-11 rounded-xl bg-amber-400/10 border border-amber-300/20 text-amber-300 flex items-center justify-center mb-5">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-sm">Parade & Rehearsals</h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Parade: 18:30 – 21:15 hrs · Band: 18:30 – 21:00 hrs (Tuesdays & Wednesdays during the training year).
            </p>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-white/[0.06] border border-white/10 shadow-xl shadow-black/10 backdrop-blur-md hover:bg-white/[0.09] hover:border-amber-300/40 hover:-translate-y-1 transition-all">
            <div className="w-11 h-11 rounded-xl bg-amber-400/10 border border-amber-300/20 text-amber-300 flex items-center justify-center mb-5">
              <Music className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-sm">Cadet Band Portal</h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Direct access to assigned instrument parts, scores, PDF preview, and downloads.
            </p>
            <div className="mt-5 pt-4 border-t border-white/10 text-[10px] text-slate-300 font-mono flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>Woodwinds · Brass · Percussion</span>
            </div>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-white/[0.06] border border-white/10 shadow-xl shadow-black/10 backdrop-blur-md hover:bg-white/[0.09] hover:border-amber-300/40 hover:-translate-y-1 transition-all">
            <div className="w-11 h-11 rounded-xl bg-amber-400/10 border border-amber-300/20 text-amber-300 flex items-center justify-center mb-5">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-sm">Phantom Flight Excellence</h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Ceremonial drill, musical performance, and leadership through teamwork.
            </p>
            <div className="mt-5 pt-4 border-t border-white/10 text-[10px] text-slate-300 font-mono flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>Royal Canadian Air Cadets</span>
            </div>
          </div>
        </div>
      </div></main>

      <footer className="w-full bg-[#051120] border-t border-white/10 py-6 px-4 text-center text-xs text-slate-400">
        Phantom Flight
      </footer>
    </div>
  );
};
