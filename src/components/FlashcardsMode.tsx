import React, { useState } from 'react';
import { DrugEntry } from '../types';
import { Sparkles, Eye, EyeOff, RotateCcw, ChevronLeft, ChevronRight, CheckCircle2, Bookmark, Lightbulb, ShieldAlert } from 'lucide-react';

interface FlashcardsModeProps {
  data: DrugEntry[];
}

export const FlashcardsMode: React.FC<FlashcardsModeProps> = ({ data }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState<{
    mechanism: boolean;
    adverse: boolean;
    pearl: boolean;
  }>({
    mechanism: false,
    adverse: false,
    pearl: false,
  });
  const [masteredIds, setMasteredIds] = useState<string[]>([]);

  const currentDrug = data[currentIndex];

  const handleNext = () => {
    setRevealed({ mechanism: false, adverse: false, pearl: false });
    setCurrentIndex((prev) => (prev + 1) % data.length);
  };

  const handlePrev = () => {
    setRevealed({ mechanism: false, adverse: false, pearl: false });
    setCurrentIndex((prev) => (prev - 1 + data.length) % data.length);
  };

  const toggleMastered = (id: string) => {
    setMasteredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const revealAll = () => {
    setRevealed({ mechanism: true, adverse: true, pearl: true });
  };

  const hideAll = () => {
    setRevealed({ mechanism: false, adverse: false, pearl: false });
  };

  const isMastered = masteredIds.includes(currentDrug.id);

  return (
    <div id="flashcard-mode-container" className="max-w-4xl mx-auto space-y-6">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-500/20 text-blue-400 rounded-xl">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100">
              Active Recall Board Flashcards
            </h2>
            <p className="text-xs text-slate-400">
              Card {currentIndex + 1} of {data.length} • {masteredIds.length} Mastered
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={revealAll}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors cursor-pointer"
          >
            Reveal All
          </button>
          <button
            onClick={hideAll}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors cursor-pointer"
          >
            Hide All
          </button>
          <button
            onClick={() => toggleMastered(currentDrug.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              isMastered
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {isMastered ? 'Mastered' : 'Mark as Mastered'}
          </button>
        </div>
      </div>

      {/* Main Flashcard Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
        {/* Card Front: Drug Class & Representative Agents */}
        <div className="border-b border-slate-800 pb-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800/40">
              {currentDrug.category.toUpperCase()} • {currentDrug.subclass}
            </span>
            <span className="text-xs text-slate-500 font-mono">
              #{currentIndex + 1}
            </span>
          </div>

          <h3 className="text-2xl font-black text-slate-100 mb-3">
            {currentDrug.drugClass}
          </h3>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
              Representative Agents:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {currentDrug.representativeAgents.map((agent, i) => (
                <div key={i} className="text-xs bg-slate-900/90 p-2 rounded-lg border border-slate-800">
                  <span className="font-bold text-blue-400">{agent.generic}</span>
                  {agent.brand && <span className="text-slate-400 italic"> ({agent.brand})</span>}
                  {agent.route && <div className="text-[10px] text-slate-500 mt-0.5">Route: {agent.route}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 1: Mechanism of Action (Hidden by Default) */}
        <div className="bg-slate-950/60 rounded-xl border border-slate-800/80 overflow-hidden">
          <button
            onClick={() => setRevealed(prev => ({ ...prev, mechanism: !prev.mechanism }))}
            className="w-full flex items-center justify-between p-3.5 bg-slate-950 hover:bg-slate-900/80 transition-colors text-left cursor-pointer"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-blue-300">
              <Lightbulb className="w-4 h-4 text-blue-400" />
              <span>Mechanism of Action (Receptor & Cellular Cascade)</span>
            </div>
            <span className="text-xs text-slate-400 flex items-center gap-1">
              {revealed.mechanism ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {revealed.mechanism ? 'Hide' : 'Click to Reveal'}
            </span>
          </button>

          {revealed.mechanism && (
            <div className="p-4 pt-2 text-xs space-y-2 border-t border-slate-800">
              <div className="text-slate-200 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                <strong className="text-blue-300">Receptor: </strong> {currentDrug.mechanismOfAction.receptorLevel}
              </div>
              <ul className="space-y-1 text-slate-300 pl-2">
                {currentDrug.mechanismOfAction.cellularEffect.map((c, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-blue-400">•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Section 2: Adverse Effects & Black Box Warnings (Hidden by Default) */}
        <div className="bg-slate-950/60 rounded-xl border border-slate-800/80 overflow-hidden">
          <button
            onClick={() => setRevealed(prev => ({ ...prev, adverse: !prev.adverse }))}
            className="w-full flex items-center justify-between p-3.5 bg-slate-950 hover:bg-slate-900/80 transition-colors text-left cursor-pointer"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-red-300">
              <ShieldAlert className="w-4 h-4 text-red-400" />
              <span>Key Adverse Effects & Boxed Warnings</span>
            </div>
            <span className="text-xs text-slate-400 flex items-center gap-1">
              {revealed.adverse ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {revealed.adverse ? 'Hide' : 'Click to Reveal'}
            </span>
          </button>

          {revealed.adverse && (
            <div className="p-4 pt-2 text-xs space-y-2 border-t border-slate-800">
              {currentDrug.keyAdverseEffects.blackBoxOrSevere.length > 0 && (
                <div className="bg-red-950/40 p-2.5 rounded-lg border border-red-800/60 text-red-200">
                  <span className="font-bold block text-red-400 mb-1">Black Box / Critical:</span>
                  <ul className="space-y-1">
                    {currentDrug.keyAdverseEffects.blackBoxOrSevere.map((b, i) => (
                      <li key={i}>• {b}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="text-slate-300 pl-2">
                <span className="font-semibold text-slate-400 block mb-1">Common Toxicities:</span>
                <ul className="space-y-1">
                  {currentDrug.keyAdverseEffects.common.map((a, i) => (
                    <li key={i}>• {a}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Section 3: High-Yield Pearl & Mnemonic (Hidden by Default) */}
        <div className="bg-slate-950/60 rounded-xl border border-slate-800/80 overflow-hidden">
          <button
            onClick={() => setRevealed(prev => ({ ...prev, pearl: !prev.pearl }))}
            className="w-full flex items-center justify-between p-3.5 bg-slate-950 hover:bg-slate-900/80 transition-colors text-left cursor-pointer"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>High-Yield Board Pearl, Mnemonic & Triggers</span>
            </div>
            <span className="text-xs text-slate-400 flex items-center gap-1">
              {revealed.pearl ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {revealed.pearl ? 'Hide' : 'Click to Reveal'}
            </span>
          </button>

          {revealed.pearl && (
            <div className="p-4 pt-2 text-xs space-y-3 border-t border-slate-800">
              <div className="bg-amber-950/30 p-3 rounded-lg border border-amber-800/50 text-amber-100">
                <strong className="text-amber-300">Clinical Pearl: </strong>
                {currentDrug.highYieldClinicalPearl.pearl}
              </div>

              {currentDrug.highYieldClinicalPearl.mnemonic && (
                <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 font-mono text-amber-200">
                  <span className="text-slate-400 font-sans block text-[11px] mb-0.5">Mnemonic:</span>
                  {currentDrug.highYieldClinicalPearl.mnemonic}
                </div>
              )}

              <div>
                <span className="text-slate-400 text-[11px] font-semibold block mb-1">Board Triggers:</span>
                <div className="flex flex-wrap gap-1.5">
                  {currentDrug.highYieldClinicalPearl.boardExamTriggers.map((t, i) => (
                    <span key={i} className="px-2 py-0.5 bg-slate-800 text-slate-200 text-[11px] rounded border border-slate-700">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <button
            onClick={handlePrev}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>

          <div className="flex items-center gap-1">
            {data.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setRevealed({ mechanism: false, adverse: false, pearl: false });
                  setCurrentIndex(i);
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentIndex === i ? 'bg-blue-400 w-4' : 'bg-slate-700 hover:bg-slate-600'
                }`}
                title={`Go to card ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-900/30 transition-colors cursor-pointer"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
