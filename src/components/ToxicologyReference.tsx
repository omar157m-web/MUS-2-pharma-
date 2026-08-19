import React from 'react';
import { TOXICOLOGY_DATA } from '../data/pharmacologyData';
import { AlertOctagon, HeartHandshake, ShieldCheck, Flame, Zap } from 'lucide-react';

export const ToxicologyReference: React.FC = () => {
  return (
    <div id="toxicology-reference-view" className="space-y-6">
      <div className="bg-gradient-to-r from-red-950/60 via-slate-900 to-slate-900 border border-red-900/40 p-6 rounded-2xl">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-red-500/20 text-red-400 rounded-xl border border-red-500/30">
            <AlertOctagon className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-100">
              High-Yield Toxicology & Antidote Master Reference
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Classic board exam toxic syndromes, cellular pathophysiology, specific rescue antidotes, and clinical protocols.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {TOXICOLOGY_DATA.map((tox, idx) => (
          <div
            key={idx}
            className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 shadow-lg space-y-4 transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] uppercase font-bold text-red-400 tracking-wider bg-red-950/80 px-2 py-0.5 rounded border border-red-800/40">
                    Toxicity Syndrome #{idx + 1}
                  </span>
                  <h3 className="text-base font-bold text-slate-100 mt-1">
                    {tox.toxin}
                  </h3>
                </div>
                <Flame className="w-5 h-5 text-amber-400 shrink-0 mt-1" />
              </div>

              {/* Toxic Dose & Pathophysiology */}
              <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800/80 text-xs">
                <span className="text-[11px] font-bold text-amber-300 block mb-1">
                  Toxic Mechanism & Dose:
                </span>
                <p className="text-slate-300 leading-relaxed">
                  {tox.toxicDoseAndMechanism}
                </p>
              </div>

              {/* Presentation */}
              <div className="text-xs space-y-1.5">
                <span className="text-[11px] font-bold text-rose-400 block">
                  Clinical Presentation & Phases:
                </span>
                <ul className="space-y-1 text-slate-300">
                  {tox.clinicalPresentation.map((pres, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-rose-400 mt-0.5">•</span>
                      <span>{pres}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Antidote and management */}
              <div className="bg-emerald-950/30 border border-emerald-800/50 p-3 rounded-xl text-xs space-y-1.5">
                <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-[11px]">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Specific Antidote & Emergency Management:</span>
                </div>
                <ul className="space-y-1 text-emerald-100">
                  {tox.specificAntidoteAndManagement.map((mgmt, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-emerald-400 font-bold mt-0.5">•</span>
                      <span>{mgmt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* High Yield Fact */}
            <div className="bg-blue-950/40 border border-blue-800/40 p-3 rounded-xl text-xs flex items-start gap-2 mt-2">
              <Zap className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-blue-300 text-[11px] block">
                  Board Exam Trigger:
                </span>
                <p className="text-blue-200 mt-0.5">
                  {tox.highYieldBoardFact}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
