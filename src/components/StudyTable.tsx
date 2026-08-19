import React, { useState } from 'react';
import { DrugEntry } from '../types';
import { 
  Check, 
  Copy, 
  Search, 
  Sparkles, 
  AlertTriangle, 
  Pill, 
  ShieldAlert, 
  FileText,
  Filter,
  Layers,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface StudyTableProps {
  data: DrugEntry[];
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
  onSelectDrugForDetail: (drug: DrugEntry) => void;
}

export const StudyTable: React.FC<StudyTableProps> = ({
  data,
  activeCategory,
  onSelectCategory,
  onSelectDrugForDetail,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [copied, setCopied] = useState(false);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Modules' },
    { id: 'opioids', label: 'Opioids & Antagonists' },
    { id: 'nsaids', label: 'NSAIDs & Antipyretics' },
    { id: 'dmards', label: 'DMARDs & Biologics' },
    { id: 'gout', label: 'Anti-Gout Regimens' },
  ];

  const filteredData = data.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const query = searchTerm.toLowerCase().trim();
    if (!query) return matchesCategory;

    const matchesSearch =
      item.drugClass.toLowerCase().includes(query) ||
      item.subclass.toLowerCase().includes(query) ||
      item.representativeAgents.some(
        (a) => a.generic.toLowerCase().includes(query) || (a.brand && a.brand.toLowerCase().includes(query))
      ) ||
      item.mechanismOfAction.receptorLevel.toLowerCase().includes(query) ||
      item.primaryIndications.firstLine.some((ind) => ind.toLowerCase().includes(query)) ||
      item.keyAdverseEffects.blackBoxOrSevere.some((eff) => eff.toLowerCase().includes(query)) ||
      item.highYieldClinicalPearl.pearl.toLowerCase().includes(query) ||
      (item.highYieldClinicalPearl.mnemonic && item.highYieldClinicalPearl.mnemonic.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  const generateMarkdownTable = () => {
    let md = '| Drug Class / Subclass | Representative Agents (Generic/Brand) | Mechanism of Action (Receptor/Cellular Level) | Primary Indications & First-Line Uses | Key Adverse Effects & "Black Box" Warnings | Major Contraindications & Drug Interactions | High-Yield Clinical Pearl / Board Exam Mnemonic |\n';
    md += '| :--- | :--- | :--- | :--- | :--- | :--- | :--- |\n';

    filteredData.forEach((item) => {
      const agents = item.representativeAgents
        .map((a) => `• **${a.generic}**${a.brand ? ` (*${a.brand}*)` : ''}`)
        .join('<br>');

      const mechanism = `• **Receptor:** ${item.mechanismOfAction.receptorLevel}<br>` +
        item.mechanismOfAction.cellularEffect.map((c) => `• ${c}`).join('<br>');

      const indications = `**First-Line:**<br>` +
        item.primaryIndications.firstLine.map((i) => `• ${i}`).join('<br>') +
        (item.primaryIndications.secondaryOrOffLabel.length
          ? `<br><br>**Secondary / Off-Label:**<br>` + item.primaryIndications.secondaryOrOffLabel.map((i) => `• ${i}`).join('<br>')
          : '');

      const adverse = (item.keyAdverseEffects.blackBoxOrSevere.length
        ? `**Black Box / Severe:**<br>` + item.keyAdverseEffects.blackBoxOrSevere.map((a) => `• ${a}`).join('<br>') + '<br><br>'
        : '') +
        `**Key Adverse Effects:**<br>` + item.keyAdverseEffects.common.map((a) => `• ${a}`).join('<br>');

      const contra = `**Contraindications:**<br>` +
        item.contraindicationsAndInteractions.contraindications.map((c) => `• ${c}`).join('<br>') +
        `<br><br>**Drug Interactions:**<br>` +
        item.contraindicationsAndInteractions.drugInteractions.map((d) => `• ${d}`).join('<br>');

      const pearls = `• **Clinical Pearl:** ${item.highYieldClinicalPearl.pearl}` +
        (item.highYieldClinicalPearl.mnemonic ? `<br><br>• **Mnemonic:** *${item.highYieldClinicalPearl.mnemonic}*` : '') +
        `<br><br>• **Board Triggers:** ` + item.highYieldClinicalPearl.boardExamTriggers.join('; ');

      // Clean newlines inside cells for markdown safety
      const clean = (text: string) => text.replace(/\n/g, ' ').replace(/\|/g, '\\|');

      md += `| **${clean(item.drugClass)}**<br>_${clean(item.subclass)}_ | ${clean(agents)} | ${clean(mechanism)} | ${clean(indications)} | ${clean(adverse)} | ${clean(contra)} | ${clean(pearls)} |\n`;
    });

    return md;
  };

  const handleCopyMarkdown = () => {
    const md = generateMarkdownTable();
    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const toggleRow = (id: string) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  return (
    <div id="study-table-container" className="space-y-6">
      {/* Controls Header */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg backdrop-blur-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Search bar */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              id="pharmacology-search-input"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by drug name, mechanism, toxicity, indication, or board mnemonic..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-200 px-1.5 py-0.5 rounded bg-slate-800"
              >
                Clear
              </button>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3">
            <button
              id="copy-markdown-button"
              onClick={handleCopyMarkdown}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-900/30 transition-all active:scale-95 cursor-pointer whitespace-nowrap"
              title="Copy complete table formatted in GitHub Flavored Markdown"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Markdown Copied!' : 'Export Table to Markdown'}</span>
            </button>
          </div>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-800/80">
          <div className="flex items-center text-xs font-medium text-slate-400 mr-2">
            <Filter className="w-3.5 h-3.5 mr-1" /> Class:
          </div>
          {categories.map((cat) => {
            const count = data.filter(d => cat.id === 'all' || d.category === cat.id).length;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`cat-btn-${cat.id}`}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-blue-500/20 border border-blue-400/40 text-blue-300 shadow-sm'
                    : 'bg-slate-800/60 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? 'bg-blue-500/30 text-blue-200' : 'bg-slate-700/60 text-slate-400'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results counter */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <div>
          Showing <span className="font-semibold text-slate-200">{filteredData.length}</span> high-yield drug classes
          {searchTerm && <span> matching "<span className="text-blue-400">{searchTerm}</span>"</span>}
        </div>
        <div className="text-[11px] text-slate-500 flex items-center gap-1">
          <Layers className="w-3.5 h-3.5" /> Structured according to clinical pharmacology board requirements
        </div>
      </div>

      {/* Main Table Responsive Card Container */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-950 border-b border-slate-800 text-slate-300 uppercase tracking-wider text-[11px]">
                <th className="py-3.5 px-4 font-semibold w-[14%] min-w-[160px] sticky left-0 bg-slate-950 z-10">
                  Drug Class / Subclass
                </th>
                <th className="py-3.5 px-4 font-semibold w-[14%] min-w-[170px]">
                  Representative Agents
                </th>
                <th className="py-3.5 px-4 font-semibold w-[18%] min-w-[220px]">
                  Mechanism of Action
                </th>
                <th className="py-3.5 px-4 font-semibold w-[16%] min-w-[200px]">
                  Primary Indications
                </th>
                <th className="py-3.5 px-4 font-semibold w-[18%] min-w-[220px]">
                  Key Adverse Effects & Boxed Warnings
                </th>
                <th className="py-3.5 px-4 font-semibold w-[16%] min-w-[200px]">
                  Contraindications & Interactions
                </th>
                <th className="py-3.5 px-4 font-semibold w-[16%] min-w-[220px]">
                  High-Yield Pearl / Mnemonic
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-slate-300">
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500">
                    <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-slate-600" />
                    <p className="text-sm font-medium">No pharmacology classes found matching your criteria.</p>
                    <p className="text-xs text-slate-600 mt-1">Try refining your search terms or selecting "All Modules".</p>
                  </td>
                </tr>
              ) : (
                filteredData.map((drug, index) => {
                  const isExpanded = expandedRow === drug.id;
                  return (
                    <tr
                      key={drug.id}
                      id={`drug-row-${drug.id}`}
                      className={`group hover:bg-slate-800/40 transition-colors ${
                        index % 2 === 0 ? 'bg-slate-900/40' : 'bg-slate-900/90'
                      }`}
                    >
                      {/* Column 1: Drug Class / Subclass */}
                      <td className="py-4 px-4 align-top sticky left-0 bg-slate-900 group-hover:bg-slate-800/90 transition-colors z-10 border-r border-slate-800/60 shadow-sm">
                        <div className="space-y-1.5">
                          <span className="inline-block px-2 py-0.5 text-[10px] font-semibold rounded bg-blue-950 text-blue-300 border border-blue-800/40">
                            {drug.category.toUpperCase()}
                          </span>
                          <h4 className="font-bold text-slate-100 text-sm leading-snug">
                            {drug.drugClass}
                          </h4>
                          <p className="text-xs text-slate-400 font-medium italic">
                            {drug.subclass}
                          </p>
                          <button
                            onClick={() => onSelectDrugForDetail(drug)}
                            className="mt-2 text-[11px] text-blue-400 hover:text-blue-300 flex items-center gap-1 font-medium underline underline-offset-2"
                          >
                            <Sparkles className="w-3 h-3" /> Quick Deep-Dive
                          </button>
                        </div>
                      </td>

                      {/* Column 2: Representative Agents */}
                      <td className="py-4 px-4 align-top">
                        <ul className="space-y-2">
                          {drug.representativeAgents.map((agent, i) => (
                            <li key={i} className="text-xs">
                              <div className="flex items-center gap-1.5 font-semibold text-slate-100">
                                <Pill className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                                <span>{agent.generic}</span>
                              </div>
                              {agent.brand && (
                                <div className="text-[11px] text-slate-400 pl-5 italic">
                                  Brand: {agent.brand}
                                </div>
                              )}
                              {agent.route && (
                                <div className="text-[10px] text-slate-500 pl-5">
                                  Route: {agent.route}
                                </div>
                              )}
                            </li>
                          ))}
                        </ul>
                      </td>

                      {/* Column 3: Mechanism of Action */}
                      <td className="py-4 px-4 align-top">
                        <div className="space-y-2 text-xs leading-relaxed">
                          <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800/80">
                            <span className="font-semibold text-blue-300 block text-[11px] mb-0.5">
                              Receptor Target:
                            </span>
                            <span className="text-slate-200">{drug.mechanismOfAction.receptorLevel}</span>
                          </div>
                          <div className="space-y-1 pl-1">
                            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                              Cellular Cascade:
                            </span>
                            <ul className="space-y-1 text-slate-300">
                              {drug.mechanismOfAction.cellularEffect.map((c, i) => (
                                <li key={i} className="flex items-start gap-1.5">
                                  <span className="text-blue-400 mt-1">•</span>
                                  <span>{c}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </td>

                      {/* Column 4: Primary Indications */}
                      <td className="py-4 px-4 align-top">
                        <div className="space-y-2.5 text-xs">
                          <div>
                            <span className="inline-flex items-center gap-1 font-bold text-emerald-400 text-[11px] mb-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                              First-Line Indications:
                            </span>
                            <ul className="space-y-1 text-slate-200">
                              {drug.primaryIndications.firstLine.map((ind, i) => (
                                <li key={i} className="flex items-start gap-1.5">
                                  <span className="text-emerald-400/80 mt-1">•</span>
                                  <span>{ind}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {drug.primaryIndications.secondaryOrOffLabel.length > 0 && (
                            <div className="pt-1.5 border-t border-slate-800/60">
                              <span className="inline-flex items-center gap-1 font-semibold text-amber-300 text-[11px] mb-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                                Secondary / Off-Label:
                              </span>
                              <ul className="space-y-1 text-slate-400">
                                {drug.primaryIndications.secondaryOrOffLabel.map((sec, i) => (
                                  <li key={i} className="flex items-start gap-1.5">
                                    <span className="text-amber-400/60 mt-1">•</span>
                                    <span>{sec}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Column 5: Adverse Effects & Boxed Warnings */}
                      <td className="py-4 px-4 align-top">
                        <div className="space-y-2 text-xs">
                          {drug.keyAdverseEffects.blackBoxOrSevere.length > 0 && (
                            <div className="bg-red-950/40 border border-red-800/50 p-2.5 rounded-lg text-red-200 space-y-1">
                              <div className="flex items-center gap-1 text-[11px] font-bold text-red-400">
                                <ShieldAlert className="w-3.5 h-3.5 text-red-400 shrink-0" />
                                <span>Black Box / Severe Warnings:</span>
                              </div>
                              <ul className="space-y-1 text-[11px]">
                                {drug.keyAdverseEffects.blackBoxOrSevere.map((warn, i) => (
                                  <li key={i} className="flex items-start gap-1">
                                    <span className="text-red-400 font-bold">•</span>
                                    <span>{warn}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          <div className="space-y-1">
                            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                              Common / Significant Effects:
                            </span>
                            <ul className="space-y-1 text-slate-300">
                              {drug.keyAdverseEffects.common.map((adv, i) => (
                                <li key={i} className="flex items-start gap-1.5">
                                  <span className="text-slate-500 mt-1">•</span>
                                  <span>{adv}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </td>

                      {/* Column 6: Contraindications & Interactions */}
                      <td className="py-4 px-4 align-top">
                        <div className="space-y-2.5 text-xs">
                          <div>
                            <span className="font-bold text-rose-400 text-[11px] block mb-1">
                              Major Contraindications:
                            </span>
                            <ul className="space-y-1 text-slate-300">
                              {drug.contraindicationsAndInteractions.contraindications.map((c, i) => (
                                <li key={i} className="flex items-start gap-1.5">
                                  <span className="text-rose-400 mt-1">•</span>
                                  <span>{c}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="pt-1.5 border-t border-slate-800/60">
                            <span className="font-bold text-amber-300 text-[11px] block mb-1">
                              Drug Interactions:
                            </span>
                            <ul className="space-y-1 text-slate-300">
                              {drug.contraindicationsAndInteractions.drugInteractions.map((d, i) => (
                                <li key={i} className="flex items-start gap-1.5">
                                  <span className="text-amber-400 mt-1">•</span>
                                  <span>{d}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </td>

                      {/* Column 7: High-Yield Clinical Pearl & Mnemonic */}
                      <td className="py-4 px-4 align-top bg-blue-950/10">
                        <div className="space-y-2 text-xs">
                          <div className="bg-blue-900/30 border border-blue-700/40 p-2.5 rounded-lg text-blue-200">
                            <div className="flex items-center gap-1 font-bold text-blue-300 text-[11px] mb-1">
                              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                              <span>Clinical Board Pearl:</span>
                            </div>
                            <p className="text-xs leading-relaxed text-blue-100">
                              {drug.highYieldClinicalPearl.pearl}
                            </p>
                          </div>

                          {drug.highYieldClinicalPearl.mnemonic && (
                            <div className="bg-amber-950/30 border border-amber-800/40 p-2 rounded-lg text-amber-200 text-[11px]">
                              <span className="font-bold text-amber-400 block mb-0.5">Mnemonic:</span>
                              <p className="font-mono text-amber-100">
                                {drug.highYieldClinicalPearl.mnemonic}
                              </p>
                            </div>
                          )}

                          <div className="pt-1">
                            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">
                              Exam Trigger Phrases:
                            </span>
                            <div className="flex flex-wrap gap-1">
                              {drug.highYieldClinicalPearl.boardExamTriggers.map((trig, i) => (
                                <span
                                  key={i}
                                  className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700/60"
                                >
                                  {trig}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
