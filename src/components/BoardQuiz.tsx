import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, AlertTriangle, ArrowRight, RotateCcw } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  associatedDrug: string;
}

const BOARD_QUESTIONS: Question[] = [
  {
    id: 1,
    question: "A 48-year-old man with a history of severe chronic gout is prescribed allopurinol. He is also taking azathioprine for Crohn's disease. If the physician does not adjust the medication regimen, what life-threatening complication is this patient at highest risk of developing?",
    options: [
      "Severe centrilobular hepatic necrosis",
      "Profound bone marrow suppression and fatal pancytopenia",
      "Acute renal papillary necrosis",
      "Lethal ventricular tachycardia and Torsades de Pointes"
    ],
    correctIndex: 1,
    explanation: "Allopurinol inhibits Xanthine Oxidase, the principal enzyme that metabolizes 6-mercaptopurine (the active metabolite of azathioprine). Co-administration without a 60–75% dose reduction leads to severe accumulation of active 6-MP and lethal bone marrow aplasia.",
    associatedDrug: "Allopurinol / Xanthine Oxidase Inhibitors"
  },
  {
    id: 2,
    question: "A 6-year-old child presents with high fever and rash following a varicella (chickenpox) infection. The parents administered an over-the-counter antipyretic. Two days later, the child exhibits vomiting, lethargy, confusion, and hepatomegaly with elevated AST/ALT and normal bilirubin. What drug was most likely given?",
    options: [
      "Paracetamol (Acetaminophen)",
      "Ibuprofen",
      "Aspirin (Acetylsalicylic acid)",
      "Diphenhydramine"
    ],
    correctIndex: 2,
    explanation: "Aspirin administration to children with viral febrile illnesses (influenza, varicella) is strongly linked to Reye Syndrome, characterized by acute microvesicular fatty liver disease and fulminant non-inflammatory encephalopathy.",
    associatedDrug: "Salicylates / Aspirin"
  },
  {
    id: 3,
    question: "A patient with acute renal colic is administered an opioid analgesic. On examination, the patient exhibits tachycardia and mydriasis (pupil dilation) rather than pinpoint miosis. After repeated doses, the patient develops muscle twitches and generalized seizures. Which opioid was administered?",
    options: [
      "Morphine sulfate",
      "Fentanyl",
      "Meperidine (Pethidine)",
      "Methadone"
    ],
    correctIndex: 2,
    explanation: "Meperidine possesses atropine-like anticholinergic activity, causing mydriasis and tachycardia. Its active hepatic metabolite, normeperidine, accumulates (especially in renal impairment) and causes CNS excitation, tremors, and seizures.",
    associatedDrug: "Meperidine / Pethidine"
  },
  {
    id: 4,
    question: "A 52-year-old woman with active rheumatoid arthritis is started on a DMARD. Prior to initiation, the rheumatologist orders an automated visual field test and optical coherence tomography (OCT) of the macula. Which medication was prescribed?",
    options: [
      "Methotrexate",
      "Leflunomide",
      "Sulfasalazine",
      "Hydroxychloroquine"
    ],
    correctIndex: 3,
    explanation: "Hydroxychloroquine (Plaquenil) can accumulate in the retinal pigment epithelium, causing irreversible retinal toxicity and classic 'Bull's-eye Maculopathy'. Annual baseline and follow-up ophthalmologic screening is mandatory.",
    associatedDrug: "Hydroxychloroquine (Plaquenil)"
  },
  {
    id: 5,
    question: "A 28-year-old woman with severe rheumatoid arthritis is planning to conceive in the near future. She is currently taking a csDMARD that inhibits dihydroorotate dehydrogenase. Because of the drug's long half-life and enterohepatic circulation, an 11-day washout protocol is initiated. Which binding agent is used?",
    options: [
      "N-Acetylcysteine",
      "Cholestyramine",
      "Sodium Bicarbonate",
      "Leucovorin"
    ],
    correctIndex: 1,
    explanation: "Leflunomide inhibits dihydroorotate dehydrogenase. Its active metabolite persists for up to 2 years in plasma due to enterohepatic recycling. An 11-day washout regimen with Cholestyramine (8g TID) is used to rapidly lower plasma levels before pregnancy.",
    associatedDrug: "Leflunomide (Arava)"
  }
];

export const BoardQuiz: React.FC = () => {
  const [selectedAnswers, setSelectedAnswers] = useState<{ [qId: number]: number }>({});
  const [showResults, setShowResults] = useState<{ [qId: number]: boolean }>({});

  const handleSelectOption = (qId: number, optIdx: number) => {
    if (showResults[qId]) return;
    setSelectedAnswers(prev => ({ ...prev, [qId]: optIdx }));
  };

  const handleCheckAnswer = (qId: number) => {
    setShowResults(prev => ({ ...prev, [qId]: true }));
  };

  const handleReset = (qId: number) => {
    setSelectedAnswers(prev => {
      const copy = { ...prev };
      delete copy[qId];
      return copy;
    });
    setShowResults(prev => {
      const copy = { ...prev };
      delete copy[qId];
      return copy;
    });
  };

  return (
    <div id="board-quiz-view" className="space-y-6 max-w-4xl mx-auto">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/30">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-100">
              USMLE / Board-Style Clinical Case Vignettes
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Test your mastery of high-yield mechanisms, fatal drug interactions, and toxic clinical presentations.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {BOARD_QUESTIONS.map((q, idx) => {
          const selected = selectedAnswers[q.id];
          const isSubmitted = showResults[q.id];
          const isCorrect = selected === q.correctIndex;

          return (
            <div
              key={q.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-950/80 px-2.5 py-1 rounded border border-blue-800/40">
                  Clinical Vignette #{idx + 1}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  Focus: {q.associatedDrug}
                </span>
              </div>

              <p className="text-sm font-medium text-slate-100 leading-relaxed">
                {q.question}
              </p>

              {/* Options */}
              <div className="space-y-2.5 pt-2">
                {q.options.map((opt, optIdx) => {
                  let btnStyle = 'bg-slate-950 hover:bg-slate-800 border-slate-800 text-slate-300';
                  
                  if (selected === optIdx) {
                    btnStyle = 'bg-blue-900/40 border-blue-500 text-blue-200';
                  }

                  if (isSubmitted) {
                    if (optIdx === q.correctIndex) {
                      btnStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-200';
                    } else if (selected === optIdx) {
                      btnStyle = 'bg-red-950/80 border-red-500 text-red-200';
                    } else {
                      btnStyle = 'bg-slate-950/40 border-slate-800/60 text-slate-500 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      disabled={isSubmitted}
                      onClick={() => handleSelectOption(q.id, optIdx)}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs font-medium transition-all flex items-start gap-3 cursor-pointer ${btnStyle}`}
                    >
                      <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-[10px] shrink-0 font-bold">
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span className="pt-0.5">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Check Answer Button / Explanation */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                {!isSubmitted ? (
                  <button
                    disabled={selected === undefined}
                    onClick={() => handleCheckAnswer(q.id)}
                    className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:hover:bg-blue-600 text-white text-xs font-semibold shadow-md transition-all cursor-pointer"
                  >
                    Submit & Check Answer
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold flex items-center gap-1.5 ${isCorrect ? 'text-emerald-400' : 'text-red-400'}`}>
                      {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                      {isCorrect ? 'Correct! High-Yield Concept Mastered.' : 'Incorrect.'}
                    </span>
                    <button
                      onClick={() => handleReset(q.id)}
                      className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1 underline ml-2"
                    >
                      <RotateCcw className="w-3 h-3" /> Retry
                    </button>
                  </div>
                )}
              </div>

              {isSubmitted && (
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs space-y-1.5 mt-3">
                  <span className="font-bold text-amber-300 block text-[11px]">
                    Comprehensive Board Rationale:
                  </span>
                  <p className="text-slate-300 leading-relaxed">
                    {q.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
