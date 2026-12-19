import React from 'react';
import { ArrowLeft, ShieldAlert } from 'lucide-react';

interface DisclaimerPageProps {
  onBack: () => void;
}

export const DisclaimerPage: React.FC<DisclaimerPageProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-[#d9efff] text-[#102a43]">
      <header className="border-b border-sky-300/60 bg-[#c5e5fa]/90">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <span className="text-lg font-black tracking-wide">Phantom Flight</span>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-[#102a43] transition-colors hover:bg-white/50"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to website
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="rounded-2xl border border-white/80 bg-white/75 p-6 shadow-xl shadow-sky-900/5 sm:p-10">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400/20 text-[#102a43]">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#55738d]">Policies & Information</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Website Disclaimer</h1>
          <p className="mt-3 text-sm text-[#55738d]">Last updated: December 19, 2026</p>

          <div className="mt-8 space-y-6 text-sm leading-7 text-[#294b68] sm:text-base">
            <section>
              <h2 className="text-lg font-bold text-[#102a43]">Independent website</h2>
              <p className="mt-2">
                Phantom Flight is an independently created and maintained website. It is not an official Government of Canada, Department of National Defence, Canadian Armed Forces, or Royal Canadian Air Cadets website, unless expressly stated otherwise in writing by the relevant authority. The website is not intended to speak on behalf of, or serve as an official communication channel for, those organizations.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[#102a43]">Views and opinions</h2>
              <p className="mt-2">
                Content published on this website, including text, announcements, documents, opinions, and other materials, may reflect the views of the individual contributors who created or submitted it. Such content does not necessarily represent or reflect the official views, policies, positions, or endorsements of the band, its leadership, the cadet program, the Department of National Defence, the Canadian Armed Forces, or any affiliated organization.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[#102a43]">Accuracy and currency</h2>
              <p className="mt-2">
                We make reasonable efforts to keep information accurate and up to date, but information may be incomplete, changed, or out of date. Important instructions, schedules, requirements, and official direction should always be confirmed through the appropriate official channels or authorized personnel.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[#102a43]">Names, insignia, and references</h2>
              <p className="mt-2">
                References to organizations, programs, units, names, or insignia are provided for identification and informational purposes. Their appearance does not, by itself, imply official ownership, sponsorship, approval, or endorsement of this website.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[#102a43]">Contact and corrections</h2>
              <p className="mt-2">
                If you believe content on this website is inaccurate, outdated, or inappropriate, please raise it with the website administrator so it can be reviewed.
              </p>
            </section>
          </div>
        </div>
      </main>

      <footer className="border-t border-sky-300/60 bg-[#b9def7] px-4 py-5 text-center text-xs text-[#365570]">
        © {new Date().getFullYear()} Phantom Flight. All rights reserved.
      </footer>
    </div>
  );
};
