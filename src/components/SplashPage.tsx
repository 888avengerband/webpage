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
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-body">
      <header className="w-full bg-white/95 backdrop-blur-md border-b border-sky-100 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <SquadronCrest size="sm" />
            <span className="font-heading font-black text-sm tracking-tight text-slate-900">
              Phantom Flight
            </span>
          </div>
          <button
            onClick={onGoToLogin}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-600 text-white font-semibold text-xs transition-colors shadow-sm"
          >
            <span>Cadet Portal Login</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 flex flex-col items-center text-center">
        <div className="mb-6 p-4 rounded-2xl bg-sky-50/70 border border-sky-100">
          <SquadronCrest size="xl" showMotto={false} />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-mono font-semibold mb-4">
          <Shield className="w-3.5 h-3.5 text-sky-500" />
          <span>ROYAL CANADIAN AIR CADETS</span>
        </div>

        <h1 className="font-heading text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-tight max-w-3xl">
          Phantom Flight
        </h1>

        <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl font-body">
          Official sheet music locker, rehearsal attendance tracker, and member administration system for cadet musicians.
        </p>

        <div className="mt-7">
          <button
            onClick={onGoToLogin}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Music className="w-4 h-4" />
            <span>Enter Cadet Music Locker</span>
            <ArrowRight className="w-4 h-4 ml-0.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12 w-full text-left">
          <div className="p-6 rounded-2xl bg-white border border-sky-100 shadow-sm hover:border-sky-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 text-sky-600 flex items-center justify-center mb-4">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Parade & Rehearsals</h3>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Parade: 18:30 – 21:15 hrs · Band: 18:30 – 21:00 hrs (Tuesdays & Wednesdays during the training year).
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-sky-100 shadow-sm hover:border-sky-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 text-sky-600 flex items-center justify-center mb-4">
              <Music className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Cadet Music Locker</h3>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Direct access to assigned instrument parts, scores, PDF preview, and downloads.
            </p>
            <div className="mt-4 pt-3 border-t border-sky-50 text-[11px] text-slate-600 font-mono flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-sky-500 shrink-0" />
              <span>Woodwinds · Brass · Percussion</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-sky-100 shadow-sm hover:border-sky-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 text-sky-600 flex items-center justify-center mb-4">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Phantom Flight Excellence</h3>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Ceremonial drill, musical performance, and leadership through teamwork.
            </p>
            <div className="mt-4 pt-3 border-t border-sky-50 text-[11px] text-slate-600 font-mono flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-sky-500 shrink-0" />
              <span>Royal Canadian Air Cadets</span>
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full bg-white border-t border-sky-100 py-6 px-4 text-center text-xs text-slate-500">
        Phantom Flight
      </footer>
    </div>
  );
};
