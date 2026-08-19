import React, { useState } from 'react';
import { RECEPTOR_PATHWAYS } from '../data/pharmacologyData';
import { GitBranch, Zap, Activity, HelpCircle, ArrowRight } from 'lucide-react';

export const ReceptorVisualizer: React.FC = () => {
  const [selectedPathway, setSelectedPathway] = useState<string>(RECEPTOR_PATHWAYS[0].id);

  const active = RECEPTOR_PATHWAYS.find((p) => p.id === selectedPathway) || RECEPTOR_PATHWAYS[0];

  return (
    <div id="receptor-visualizer-container" className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-purple-500/20 text-purple-400 rounded-xl border border-purple-500/30">
            <GitBranch className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-100">
              Receptor Signaling & Cellular Pathway Maps
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Molecular mechanisms of opioid GPCRs, COX-1/2/3 Arachidonic cascade, and Purine/URAT1 renal pathways.
            </p>
          </div>
        </div>

        {/* Pathway Tabs */}
        <div className="flex flex-wrap gap-2 mt-5">
          {RECEPTOR_PATHWAYS.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedPathway(p.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedPathway === p.id
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/40'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              {p.name.split('(')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main Pathway Detail Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
        <div className="border-b border-slate-800 pb-4">
          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800/40">
            Target Type: {active.receptorType}
          </span>
          <h3 className="text-xl font-black text-slate-100 mt-2">
            {active.name}
          </h3>
        </div>

        {/* Step-by-step Signaling Cascade */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
          <div className="flex items-center gap-2 text-xs font-bold text-purple-300 uppercase tracking-wider mb-2">
            <Zap className="w-4 h-4 text-purple-400" />
            <span>Biochemical Cascade & Second Messengers</span>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed font-mono bg-slate-900/90 p-3 rounded-lg border border-slate-800">
            {active.signalingCascade}
          </p>
        </div>

        {/* Cellular & Physiological Outcomes */}
        <div className="space-y-3">
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
            Cellular Effects & Tissue Distribution:
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {active.cellularEffects.map((effect, idx) => {
              const parts = effect.split(':');
              const title = parts.length > 1 ? parts[0] : `Site ${idx + 1}`;
              const desc = parts.length > 1 ? parts.slice(1).join(':') : effect;
              return (
                <div key={idx} className="bg-slate-950/80 p-4 rounded-xl border border-slate-800/80 space-y-1 text-xs">
                  <div className="font-bold text-purple-300 text-[11px] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-purple-400 shrink-0"></span>
                    <span>{title}</span>
                  </div>
                  <p className="text-slate-300 text-[11px] leading-relaxed pt-1">
                    {desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Clinical Board Significance */}
        <div className="bg-blue-950/30 border border-blue-800/40 p-4 rounded-xl text-xs space-y-1">
          <div className="flex items-center gap-2 text-blue-300 font-bold text-[11px]">
            <Activity className="w-4 h-4 text-blue-400" />
            <span>Clinical Pharmacology Board Correlation:</span>
          </div>
          <p className="text-blue-100 leading-relaxed pl-6">
            {active.clinicalSignificance}
          </p>
        </div>
      </div>
    </div>
  );
};
