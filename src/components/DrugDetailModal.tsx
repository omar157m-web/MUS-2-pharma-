import React from 'react';
import { DrugEntry } from '../types';
import { X, Sparkles, ShieldAlert, Pill, BookOpen, AlertTriangle } from 'lucide-react';

interface DrugDetailModalProps {
  drug: DrugEntry | null;
  onClose: () => void;
}

export const DrugDetailModal: React.FC<DrugDetailModalProps> = ({ drug, onClose }) => {
  if (!drug) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-4">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800/40">
              {drug.category.toUpperCase()} • {drug.subclass}
            </span>
            <h2 className="text-2xl font-black text-slate-100 mt-1">
              {drug.drugClass}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Representative Agents */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Representative Agents & Prototypes:
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {drug.representativeAgents.map((agent, i) => (
              <div key={i} className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
                <div className="font-bold text-blue-400 flex items-center gap-1.5">
                  <Pill className="w-3.5 h-3.5" />
                  <span>{agent.generic}</span>
                </div>
                {agent.brand && <div className="text-slate-400 italic text-[11px] mt-0.5">Brand: {agent.brand}</div>}
                {agent.route && <div className="text-slate-500 text-[10px] mt-0.5">Route: {agent.route}</div>}
              </div>
            ))}
          </div>
        </div>

        {/* Mechanism */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
          <div className="font-bold text-purple-300 flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-purple-400" />
            <span>Mechanism of Action (Receptor & Cellular Level)</span>
          </div>
          <p className="text-slate-200">{drug.mechanismOfAction.receptorLevel}</p>
          <ul className="space-y-1 text-slate-300 pl-2 pt-1 border-t border-slate-800/80">
            {drug.mechanismOfAction.cellularEffect.map((c, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-purple-400 mt-0.5">•</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Indications & Adverse Effects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Indications */}
          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="font-bold text-emerald-400 block">Indications:</span>
            <div className="space-y-1">
              <span className="text-[11px] text-emerald-300/80 font-semibold">First-Line:</span>
              <ul className="space-y-1 text-slate-200">
                {drug.primaryIndications.firstLine.map((ind, i) => (
                  <li key={i}>• {ind}</li>
                ))}
              </ul>
            </div>
            {drug.primaryIndications.secondaryOrOffLabel.length > 0 && (
              <div className="pt-2 border-t border-slate-800/80 space-y-1">
                <span className="text-[11px] text-amber-300/80 font-semibold">Secondary / Off-Label:</span>
                <ul className="space-y-1 text-slate-400">
                  {drug.primaryIndications.secondaryOrOffLabel.map((sec, i) => (
                    <li key={i}>• {sec}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Adverse */}
          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="font-bold text-rose-400 block">Adverse Effects & Toxicity:</span>
            {drug.keyAdverseEffects.blackBoxOrSevere.length > 0 && (
              <div className="p-2 bg-red-950/50 rounded-lg border border-red-800/60 text-red-200">
                <span className="font-bold text-[11px] text-red-400 block">Black Box Warnings:</span>
                <ul className="space-y-1 mt-1 text-[11px]">
                  {drug.keyAdverseEffects.blackBoxOrSevere.map((b, i) => (
                    <li key={i}>• {b}</li>
                  ))}
                </ul>
              </div>
            )}
            <ul className="space-y-1 text-slate-300">
              {drug.keyAdverseEffects.common.map((c, i) => (
                <li key={i}>• {c}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Board Pearl & Mnemonic */}
        <div className="bg-blue-950/40 border border-blue-800/50 p-4 rounded-xl space-y-2 text-xs">
          <div className="flex items-center gap-1.5 font-bold text-blue-300">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span>High-Yield Clinical Pearl & Exam Mnemonic:</span>
          </div>
          <p className="text-blue-100 leading-relaxed">
            {drug.highYieldClinicalPearl.pearl}
          </p>
          {drug.highYieldClinicalPearl.mnemonic && (
            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 text-amber-200 font-mono text-[11px]">
              <span className="text-slate-400 font-sans block text-[10px]">Board Mnemonic:</span>
              {drug.highYieldClinicalPearl.mnemonic}
            </div>
          )}
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
          >
            Close Deep-Dive
          </button>
        </div>
      </div>
    </div>
  );
};
