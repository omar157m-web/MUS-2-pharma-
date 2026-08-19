import React, { useState } from 'react';
import { Columns, Check, X, AlertCircle } from 'lucide-react';

export const ComparisonMatrix: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<'opioids' | 'nsaids' | 'gout'>('opioids');

  return (
    <div id="comparison-matrix-view" className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-cyan-500/20 text-cyan-400 rounded-xl border border-cyan-500/30">
            <Columns className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-100">
              High-Yield Head-to-Head Comparison Matrices
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Direct comparisons of prototypal agents frequently contrasted on medical board exams.
            </p>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex gap-2 mt-5">
          <button
            onClick={() => setSelectedTopic('opioids')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              selectedTopic === 'opioids'
                ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-900/40'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
            }`}
          >
            Morphine vs Meperidine vs Fentanyl vs Methadone
          </button>
          <button
            onClick={() => setSelectedTopic('nsaids')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              selectedTopic === 'nsaids'
                ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-900/40'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
            }`}
          >
            Aspirin vs Paracetamol vs Celecoxib vs Indomethacin
          </button>
          <button
            onClick={() => setSelectedTopic('gout')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              selectedTopic === 'gout'
                ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-900/40'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
            }`}
          >
            Acute Gout Flare vs Chronic Urate-Lowering Therapy
          </button>
        </div>
      </div>

      {/* Opioids Comparison Table */}
      {selectedTopic === 'opioids' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="p-4 bg-slate-950 border-b border-slate-800 font-bold text-sm text-cyan-300">
            Prototypic Opioids Head-to-Head Comparison
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-950/80 text-slate-300 border-b border-slate-800">
                  <th className="p-3.5 font-semibold">Parameter</th>
                  <th className="p-3.5 font-semibold text-blue-300">Morphine</th>
                  <th className="p-3.5 font-semibold text-amber-300">Meperidine (Pethidine)</th>
                  <th className="p-3.5 font-semibold text-purple-300">Fentanyl</th>
                  <th className="p-3.5 font-semibold text-emerald-300">Methadone</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                <tr>
                  <td className="p-3.5 font-bold text-slate-400">Potency vs Morphine</td>
                  <td className="p-3.5">1x (Standard Prototype)</td>
                  <td className="p-3.5">0.1x (1/10th potency)</td>
                  <td className="p-3.5 font-bold text-purple-400">80–100x (Extreme potency)</td>
                  <td className="p-3.5">1x–2x (Variable)</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-slate-400">Pupillary Effect</td>
                  <td className="p-3.5 text-blue-300 font-semibold">Miosis ("Pinpoint pupils")</td>
                  <td className="p-3.5 text-amber-300 font-bold">Mydriasis (Atropine-like action)</td>
                  <td className="p-3.5">Miosis</td>
                  <td className="p-3.5">Miosis</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-slate-400">Half-Life & Duration</td>
                  <td className="p-3.5">t1/2 ~2–3h (Duration: 4–6h)</td>
                  <td className="p-3.5">t1/2 ~3h (Short: 2–4h)</td>
                  <td className="p-3.5">Ultra-short IV (Redistribution); Patch ~72h</td>
                  <td className="p-3.5 font-bold text-emerald-400">Very Long t1/2: 24–52 hours</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-slate-400">Smooth Muscle Spasm</td>
                  <td className="p-3.5 text-rose-300">High spasm (Oddi sphincter)</td>
                  <td className="p-3.5 text-emerald-300 font-semibold">Low spasm (Safe in colic/labor)</td>
                  <td className="p-3.5">Moderate spasm</td>
                  <td className="p-3.5">Moderate constipation</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-slate-400">Distinct Toxic Danger</td>
                  <td className="p-3.5">Severe respiratory depression; Histamine flush</td>
                  <td className="p-3.5 font-bold text-red-400">Normeperidine seizures & Fatal MAOI collapse</td>
                  <td className="p-3.5 text-purple-300">Wooden chest / Thoracic rigidity</td>
                  <td className="p-3.5 text-amber-300">QT Prolongation & Torsades de Pointes</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-slate-400">Special Clinical Niche</td>
                  <td className="p-3.5">Acute MI, Acute Pulmonary Edema</td>
                  <td className="p-3.5">Labor analgesia (Twilight sleep), Post-op shivering</td>
                  <td className="p-3.5">Neuroleptanalgesia (+ Droperidol), ICU sedation</td>
                  <td className="p-3.5">Opioid Use Disorder maintenance; Neuropathic pain</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* NSAIDs Comparison Table */}
      {selectedTopic === 'nsaids' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="p-4 bg-slate-950 border-b border-slate-800 font-bold text-sm text-cyan-300">
            Analgesic / Anti-inflammatory Agents Comparison
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-950/80 text-slate-300 border-b border-slate-800">
                  <th className="p-3.5 font-semibold">Feature</th>
                  <th className="p-3.5 font-semibold text-rose-300">Aspirin (ASA)</th>
                  <th className="p-3.5 font-semibold text-blue-300">Paracetamol (APAP)</th>
                  <th className="p-3.5 font-semibold text-purple-300">Celecoxib</th>
                  <th className="p-3.5 font-semibold text-amber-300">Indomethacin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                <tr>
                  <td className="p-3.5 font-bold text-slate-400">Enzyme Inhibition</td>
                  <td className="p-3.5 font-bold text-rose-400">Irreversible COX-1 & COX-2 (Acetylation)</td>
                  <td className="p-3.5">Central COX-3 / Peroxidase</td>
                  <td className="p-3.5 font-bold text-purple-400">Selective COX-2</td>
                  <td className="p-3.5">Reversible Non-selective COX-1 & COX-2</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-slate-400">Anti-inflammatory Effect</td>
                  <td className="p-3.5 font-semibold text-emerald-400">Very Strong (High dose)</td>
                  <td className="p-3.5 text-red-400 font-bold">NONE / Ineffective</td>
                  <td className="p-3.5 text-emerald-400">Strong</td>
                  <td className="p-3.5 font-bold text-emerald-400">Extremely Potent</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-slate-400">Antiplatelet Activity</td>
                  <td className="p-3.5 text-emerald-400 font-bold">7–10 days (Lifespan of platelet)</td>
                  <td className="p-3.5 text-slate-400">No effect</td>
                  <td className="p-3.5 text-slate-400">No effect on platelets</td>
                  <td className="p-3.5">Transient / Reversible</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-slate-400">Gastric Ulcer Risk</td>
                  <td className="p-3.5 text-red-400 font-bold">High (Local acid + PGE2 loss)</td>
                  <td className="p-3.5 text-emerald-400 font-semibold">Zero / Safe in Ulcers</td>
                  <td className="p-3.5 text-emerald-300 font-semibold">Significantly Reduced</td>
                  <td className="p-3.5 text-red-400">High</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-slate-400">Cardiovascular Risk</td>
                  <td className="p-3.5 text-emerald-300">Cardioprotective at low dose</td>
                  <td className="p-3.5">Neutral</td>
                  <td className="p-3.5 text-red-400 font-bold">Increased Thrombosis / MI</td>
                  <td className="p-3.5 text-amber-300">Standard NSAID risk</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-slate-400">Pediatric Safety</td>
                  <td className="p-3.5 text-red-400 font-bold">BANNED in viral illness (Reye)</td>
                  <td className="p-3.5 text-emerald-400 font-bold">1st Line Antipyretic</td>
                  <td className="p-3.5">Not standard</td>
                  <td className="p-3.5">Used in neonates for PDA closure</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Gout Comparison Table */}
      {selectedTopic === 'gout' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="p-4 bg-slate-950 border-b border-slate-800 font-bold text-sm text-cyan-300">
            Acute Gout Flare Management vs Chronic Urate-Lowering Therapy
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-950/80 text-slate-300 border-b border-slate-800">
                  <th className="p-3.5 font-semibold">Dimension</th>
                  <th className="p-3.5 font-semibold text-rose-300">Acute Flare Regimen (Colchicine / NSAIDs / Steroids)</th>
                  <th className="p-3.5 font-semibold text-emerald-300">Chronic Prophylaxis (Allopurinol / Febuxostat / Probenecid)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                <tr>
                  <td className="p-3.5 font-bold text-slate-400">Primary Goal</td>
                  <td className="p-3.5">Rapid relief of severe inflammatory pain and joint swelling.</td>
                  <td className="p-3.5">Lower serum urate (&lt;6.0 mg/dL), dissolve tophi, prevent future flares.</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-slate-400">Effect on Serum Uric Acid</td>
                  <td className="p-3.5 font-bold text-red-400">ZERO effect on uric acid level.</td>
                  <td className="p-3.5 font-bold text-emerald-400">Significantly lowers serum uric acid.</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-slate-400">Timing Rule</td>
                  <td className="p-3.5">Start IMMEDIATELY (within 24–36 hours of acute symptom onset).</td>
                  <td className="p-3.5 font-bold text-amber-300">Do NOT abruptly start or discontinue during an ongoing acute flare!</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-slate-400">Co-prescriptions</td>
                  <td className="p-3.5">PPI if using high-dose NSAIDs.</td>
                  <td className="p-3.5 font-semibold text-emerald-300">MUST co-prescribe prophylactic Colchicine or NSAID for 3–6 months to prevent initiation flares.</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-slate-400">Major Fatal Drug Interactions</td>
                  <td className="p-3.5">Colchicine + Strong CYP3A4 / P-gp blockers (fatal toxicity).</td>
                  <td className="p-3.5 font-bold text-red-400">Allopurinol + 6-Mercaptopurine / Azathioprine (must reduce dose by 75%!).</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
