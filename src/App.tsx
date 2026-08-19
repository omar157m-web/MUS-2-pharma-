import React, { useState } from 'react';
import { PHARMACOLOGY_DATA } from './data/pharmacologyData';
import { DrugEntry } from './types';
import { StudyTable } from './components/StudyTable';
import { ToxicologyReference } from './components/ToxicologyReference';
import { FlashcardsMode } from './components/FlashcardsMode';
import { ReceptorVisualizer } from './components/ReceptorVisualizer';
import { ComparisonMatrix } from './components/ComparisonMatrix';
import { BoardQuiz } from './components/BoardQuiz';
import { DrugDetailModal } from './components/DrugDetailModal';
import { 
  Table, 
  Flame, 
  GitBranch, 
  Columns, 
  HelpCircle, 
  Sparkles, 
  BookOpen, 
  GraduationCap,
  Download,
  Check,
  FileSpreadsheet
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'tables' | 'comparisons' | 'toxicology' | 'pathways' | 'flashcards' | 'quiz'>('tables');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedDrug, setSelectedDrug] = useState<DrugEntry | null>(null);

  const navItems = [
    { id: 'tables', label: 'Study Tables', icon: Table },
    { id: 'comparisons', label: 'Comparison Matrix', icon: Columns },
    { id: 'toxicology', label: 'Toxicity & Antidotes', icon: Flame },
    { id: 'pathways', label: 'Receptor Pathways', icon: GitBranch },
    { id: 'flashcards', label: 'Flashcard Drill', icon: Sparkles },
    { id: 'quiz', label: 'Board Vignettes', icon: GraduationCap },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-blue-500 selection:text-white">
      {/* Top Navigation Header */}
      <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand / Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-blue-900/40">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-base font-black text-slate-100 tracking-tight flex items-center gap-2">
                  <span>PHARMACOLOGY HIGH-YIELD SUITE</span>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-blue-900/80 text-blue-300 border border-blue-700/50">
                    MUS II 215
                  </span>
                </h1>
                <p className="text-[11px] text-slate-400 font-medium">
                  Musculoskeletal II • Analgesics, Opioids, NSAIDs, DMARDs & Gout
                </p>
              </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="hidden md:flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-tab-${item.id}`}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Mobile Navigation Scroll */}
          <div className="flex md:hidden overflow-x-auto py-2 gap-1 border-t border-slate-800/60 no-scrollbar">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-900 text-slate-400'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main App Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'tables' && (
          <StudyTable
            data={PHARMACOLOGY_DATA}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            onSelectDrugForDetail={setSelectedDrug}
          />
        )}

        {activeTab === 'comparisons' && <ComparisonMatrix />}

        {activeTab === 'toxicology' && <ToxicologyReference />}

        {activeTab === 'pathways' && <ReceptorVisualizer />}

        {activeTab === 'flashcards' && <FlashcardsMode data={PHARMACOLOGY_DATA} />}

        {activeTab === 'quiz' && <BoardQuiz />}
      </main>

      {/* Detail Modal */}
      <DrugDetailModal
        drug={selectedDrug}
        onClose={() => setSelectedDrug(null)}
      />

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-4 mt-12 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Clinical Pharmacology & Medical Education Study Reference • Musculoskeletal II Module</span>
          <span className="text-[11px] text-slate-600">Based on Prof. Dr. Hisham Alshekhepy Curriculum (Cairo Univ / MTI) & USMLE Step 1 Guidelines</span>
        </div>
      </footer>
    </div>
  );
}
