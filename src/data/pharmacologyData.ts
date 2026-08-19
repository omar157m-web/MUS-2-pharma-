import { DrugEntry, ToxicologyEntry, ReceptorPathway } from '../types';

export const PHARMACOLOGY_DATA: DrugEntry[] = [
  // ==========================================
  // OPIOIDS - NATURAL PHENANTHRENES
  // ==========================================
  {
    id: 'opioid-phenanthrene-morphine',
    drugClass: 'Central Analgesics: Opioids (Narcotics)',
    subclass: 'Phenanthrene Opium Alkaloids (Natural Agonist)',
    category: 'opioids',
    representativeAgents: [
      { generic: 'Morphine Sulfate / HCl', brand: 'MS Contin, Kadian, Roxanol', route: 'Oral, IV, IM, SC, Epidural', prototypical: true },
      { generic: 'Codeine (Methyl-morphine)', brand: 'Tylenol #3 (with APAP)', route: 'Oral', prototypical: false }
    ],
    mechanismOfAction: {
      receptorLevel: 'Full agonist primarily at Mu (μ1 & μ2) opioid receptors; also binds Kappa (κ) and Delta (δ) receptors. G-protein coupled (Gi/Go).',
      cellularEffect: [
        'Presynaptic: Inhibits voltage-gated Ca2+ channels → blocks release of excitatory neurotransmitters (Substance P, glutamate).',
        'Postsynaptic: Increases K+ efflux → membrane hyperpolarization → suppresses dorsal horn transmission.',
        'Inhibits adenylyl cyclase → reduces intracellular cAMP.'
      ]
    },
    primaryIndications: {
      firstLine: [
        'Severe acute visceral pain (e.g., Acute Myocardial Infarction - reduces cardiac workload).',
        'Acute Pulmonary Edema in Left Ventricular Failure (venodilation ↓ preload/pulmonary congestion; reduces adrenergic tone ↓ afterload).',
        'Terminal cancer pain & severe post-operative surgical pain.'
      ],
      secondaryOrOffLabel: [
        'Pre-anesthetic medication (sedation + analgesia).',
        'Codeine: Central antitussive for debilitating cough & mild-to-moderate pain (APC mixture).'
      ]
    },
    keyAdverseEffects: {
      common: [
        'Constipation (decreased propulsive peristalsis + sphincter spasm) & Nausea/Vomiting (CTZ stimulation).',
        'Miosis (pinpoint pupils due to Edinger-Westphal / 3rd cranial nerve nucleus stimulation).',
        'Sedation, dizziness, urinary retention, and pruritus/flushing (histamine release).'
      ],
      blackBoxOrSevere: [
        'BLACK BOX: Fatal Respiratory Depression (decreases brainstem respiratory center sensitivity to CO2).',
        'BLACK BOX: High addiction potential, abuse liability, neonatal withdrawal syndrome.',
        'Truncal / chest wall rigidity at rapid high IV boluses.'
      ],
      toxicities: [
        'Acute Morphine Overdose Triad: Coma + Respiratory Depression (<8 breaths/min) + Pinpoint Pupils (PPP).'
      ]
    },
    contraindicationsAndInteractions: {
      contraindications: [
        'Head Injury & Increased ICP (↑ CO2 causes cerebral vasodilation → spikes intracranial pressure).',
        'Severe respiratory depression, bronchial asthma, acute abdomen (masks surgical signs), and extremes of age (immature/deficient hepatic metabolism).',
        'Biliary colic as monotherapy (causes Sphincter of Oddi spasm → MUST co-administer Atropine).'
      ],
      drugInteractions: [
        'CNS depressants (sedatives, alcohol, phenothiazines) → synergistically worsen respiratory arrest.',
        'MAO Inhibitors & TCAs → potentiate CNS toxicity and serotonin syndrome risk.',
        'Amphetamines → enhances opioid analgesia.'
      ]
    },
    highYieldClinicalPearl: {
      pearl: 'Tolerance develops to almost ALL morphine depressant effects EXCEPT Miosis (PPP) and Constipation! In acute overdose, give Naloxone immediately (titrated to avoid acute precipitation of withdrawal).',
      mnemonic: 'MORPHINE: Miosis, Orthostatic hypotension, Respiratory depression, Physical dependence, Histamine/Histuria, Increased ICP, Nausea, Euphoria.',
      boardExamTriggers: ['Pinpoint pupils in comatose patient', 'Head injury is strict contraindication', 'Glucuronidation: Morphine-6-glucuronide is active']
    }
  },

  // ==========================================
  // OPIOIDS - SYNTHETIC SUBSTITUTES
  // ==========================================
  {
    id: 'opioid-synthetic-meperidine',
    drugClass: 'Central Analgesics: Opioids (Narcotics)',
    subclass: 'Synthetic Phenylpiperidines (Meperidine / Pethidine)',
    category: 'opioids',
    representativeAgents: [
      { generic: 'Meperidine (Pethidine)', brand: 'Demerol', route: 'Oral, IM, IV', prototypical: true }
    ],
    mechanismOfAction: {
      receptorLevel: 'Mu (μ) opioid receptor agonist with intrinsic Antimuscarinic (Atropine-like) properties.',
      cellularEffect: [
        'Inhibits presynaptic Ca2+ channels and stimulates postsynaptic K+ efflux.',
        'Blocks muscarinic receptors (causing tachycardia and mydriasis rather than miosis/bradycardia).'
      ]
    },
    primaryIndications: {
      firstLine: [
        'Labor & Obstetric Analgesia (combined with Hyoscine for "Twilight Sleep"; causes less depression of fetal respiratory center than morphine).',
        'Acute visceral colic (biliary & renal colic) due to lower spasmogenic effect on smooth muscles compared to morphine.'
      ],
      secondaryOrOffLabel: [
        'Postoperative shivering (rigors) control.',
        'Short-duration procedural visceral analgesia (2–4 hours duration).'
      ]
    },
    keyAdverseEffects: {
      common: [
        'Atropine-like effects: Tachycardia, dry mouth, blurred vision, mydriasis (NO pinpoint pupils!).',
        'Absence of constipation and absence of antitussive effect.'
      ],
      blackBoxOrSevere: [
        'BLACK BOX: Normeperidine neurotoxicity — hepatic metabolite Normeperidine accumulates (especially in renal impairment) causing tremor, CNS excitation, and Seizures/Convulsions.',
        'BLACK BOX: Fatal Serotonin Syndrome and hyperpyrexia when combined with MAO inhibitors.'
      ],
      toxicities: [
        'Normeperidine toxicity is NOT reversed by Naloxone and may be worsened by it (due to lowering seizure threshold).'
      ]
    },
    contraindicationsAndInteractions: {
      contraindications: [
        'Concomitant or recent (<14 days) use of MAO Inhibitors (absolute contraindication).',
        'Renal failure or prolonged chronic pain therapy (>48 hours use is contraindicated).',
        'History of epilepsy or seizure disorders.'
      ],
      drugInteractions: [
        'MAO Inhibitors (Phenelzine, Tranylcypromine, Selegiline) → Fatal hyperpyrexic delirium, convulsions, and severe respiratory collapse.',
        'SSRIs/SNRIs → elevated risk of serotonin syndrome.'
      ]
    },
    highYieldClinicalPearl: {
      pearl: 'Meperidine is the ONLY major opioid that causes MYDRIASIS (pupil dilation) rather than miosis due to atropine-like anticholinergic actions. Toxic metabolite normeperidine causes seizures.',
      mnemonic: 'MEPERIDINE: Mydriasis, Excitation (Normeperidine seizures), Pethidine in labor, Emetic down, Renal accumulation, Interaction with MAOI (Fatal!).',
      boardExamTriggers: ['Seizures after opioid in renal patient', 'Opioid causing dilated pupils & tachycardia', 'Fatal MAOI reaction']
    }
  },

  {
    id: 'opioid-synthetic-fentanyl',
    drugClass: 'Central Analgesics: Opioids (Narcotics)',
    subclass: 'Synthetic Anilidopiperidines (Fentanyl & Congeners)',
    category: 'opioids',
    representativeAgents: [
      { generic: 'Fentanyl', brand: 'Sublimaze, Duragesic, Actiq', route: 'IV, Transdermal patch, Transmucosal lozenge, Buccal', prototypical: true },
      { generic: 'Sufentanil', brand: 'Sufenta', route: 'IV (10x more potent than Fentanyl)', prototypical: false },
      { generic: 'Alfentanil', brand: 'Alfenta', route: 'IV (rapid onset, 1/4 potency of Fentanyl)', prototypical: false },
      { generic: 'Remifentanil', brand: 'Ultiva', route: 'IV (rapid esterase metabolism, t1/2 < 10 min)', prototypical: false }
    ],
    mechanismOfAction: {
      receptorLevel: 'Highly potent, selective Mu (μ) opioid receptor agonist (80–100x more potent than Morphine).',
      cellularEffect: [
        'Extreme lipid solubility allows instantaneous crossing of the blood-brain barrier.',
        'Rapid termination of initial IV bolus action is due to tissue redistribution rather than metabolism.'
      ]
    },
    primaryIndications: {
      firstLine: [
        'Surgical anesthesia & balanced neurolept-analgesia (Fentanyl + Droperidol = Innovar / Neuroleptanalgesia).',
        'Intensive Care Unit (ICU) continuous infusion sedation and intubation analgesia.',
        'Chronic breakthrough cancer pain (Transdermal patch & buccal lozenges for opioid-tolerant patients).'
      ],
      secondaryOrOffLabel: [
        'Labor epidural analgesia (adjunct to bupivacaine).'
      ]
    },
    keyAdverseEffects: {
      common: [
        'Marked respiratory depression, profound bradycardia, post-op nausea/vomiting.'
      ],
      blackBoxOrSevere: [
        'BLACK BOX: Chest wall / Wooden chest syndrome (acute vocal cord & truncal muscle rigidity preventing mechanical ventilation; treat with neuromuscular blocker and naloxone).',
        'BLACK BOX: Fatal overdose with illicit fentanyl analogues or transdermal heat exposure (e.g. heating pads ↑ absorption).'
      ],
      toxicities: [
        'Rapid apnea and chest wall rigidity requiring immediate airway control and high-dose naloxone.'
      ]
    },
    contraindicationsAndInteractions: {
      contraindications: [
        'Opioid-naive patients (for transdermal patches or buccal formulations).',
        'Acute or post-operative pain requiring short-term relief (for patches).',
        'Severe respiratory compromise or obstructive airways without mechanical ventilation.'
      ],
      drugInteractions: [
        'CYP3A4 inhibitors (Ketoconazole, Clarithromycin) → dramatically ↑ fentanyl plasma levels.',
        'CNS depressants → synergistic lethal respiratory arrest.'
      ]
    },
    highYieldClinicalPearl: {
      pearl: 'Fentanyl has ultra-high lipid solubility (rapid onset) with short single-dose duration due to REDISTRIBUTION. Combined with Droperidol (dopamine antagonist) to produce Neuroleptanalgesia and prevent fentanyl-induced emesis.',
      mnemonic: 'FENTANYL: Fast-acting (80x Morphine), Epidural/Patch, Neuroleptanalgesia (+ Droperidol), Thoracic rigidity ("Wooden Chest"), Zero histamine release (cardiac safe!).',
      boardExamTriggers: ['Wooden chest / rigid chest wall syndrome', 'Neuroleptanalgesia with droperidol', 'Transdermal patch in cancer pain']
    }
  },

  {
    id: 'opioid-synthetic-methadone',
    drugClass: 'Central Analgesics: Opioids (Narcotics)',
    subclass: 'Synthetic Diphenylheptanes (Methadone)',
    category: 'opioids',
    representativeAgents: [
      { generic: 'Methadone', brand: 'Dolophine, Methadose', route: 'Oral, IV, IM', prototypical: true },
      { generic: 'Dextropropoxyphene', brand: 'Darvon', route: 'Oral (Mild analgesic)', prototypical: false }
    ],
    mechanismOfAction: {
      receptorLevel: 'Full Mu (μ) opioid receptor agonist + NMDA receptor antagonist + Serotonin and Norepinephrine reuptake inhibitor (SNRI activity).',
      cellularEffect: [
        'NMDA blockade attenuates opioid tolerance and neuropathic central sensitization.',
        'High oral bioavailability (~80%) with a very long, variable terminal half-life (t1/2 = 24–52 hours).'
      ]
    },
    primaryIndications: {
      firstLine: [
        'Maintenance therapy and medically supervised withdrawal for Opioid Use Disorder (Heroin / Morphine addiction).',
        'Refractory chronic cancer pain and severe neuropathic pain syndromes.'
      ],
      secondaryOrOffLabel: [
        'Alternative opioid rotation when tolerance or neurotoxicity occurs with morphine.'
      ]
    },
    keyAdverseEffects: {
      common: [
        'Sedation, constipation, diaphoresis, mild euphoria, asymptomatic bradycardia.'
      ],
      blackBoxOrSevere: [
        'BLACK BOX: Dose-dependent QT prolongation and fatal Torsades de Pointes (blocks hERG potassium channels; requires baseline and follow-up ECG).',
        'BLACK BOX: Delayed respiratory depression due to cumulative tissue accumulation over days.'
      ],
      toxicities: [
        'Accidental overdose during early titration phase as drug accumulates before reaching steady state.'
      ]
    },
    contraindicationsAndInteractions: {
      contraindications: [
        'Congenital or acquired Long QT syndrome, uncorrected hypokalemia or hypomagnesemia.',
        'Severe acute bronchial asthma or respiratory depression.'
      ],
      drugInteractions: [
        'QT-prolonging drugs (Macrolides, Fluoroquinolones, Haloperidol, Amiodarone) → fatal arrhythmia.',
        'CYP3A4 / CYP2B6 inducers (Rifampin, Carbamazepine, Efavirenz) → precipitate severe opioid withdrawal.'
      ]
    },
    highYieldClinicalPearl: {
      pearl: 'Methadone has high oral bioavailability and long half-life, yielding mild, prolonged withdrawal with minimal euphoria. NMDA blockade makes it effective for neuropathic pain. Always monitor ECG for QT prolongation!',
      mnemonic: 'METHADONE: Maintenance in addiction, Extended t1/2, Torsades / QT interval prolongation, Heart rhythm monitoring, Analgesic in Neuropathic pain (NMDA blocker).',
      boardExamTriggers: ['Opioid maintenance with QT prolongation', 'Heroin substitution therapy', 'NMDA antagonist opioid']
    }
  },

  {
    id: 'opioid-mixed-agonists',
    drugClass: 'Central Analgesics: Opioids (Narcotics)',
    subclass: 'Mixed Agonist-Antagonists & Partial Agonists',
    category: 'opioids',
    representativeAgents: [
      { generic: 'Buprenorphine', brand: 'Subutex, Suboxone (+ Naloxone), Butrans', route: 'Sublingual, Transdermal, SC, IV', prototypical: true },
      { generic: 'Pentazocine', brand: 'Talwin', route: 'Oral, IV, IM', prototypical: true },
      { generic: 'Nalbuphine', brand: 'Nubain', route: 'IV, IM, SC', prototypical: false },
      { generic: 'Butorphanol', brand: 'Stadol', route: 'Nasal spray, IV, IM', prototypical: false }
    ],
    mechanismOfAction: {
      receptorLevel: 'Buprenorphine: Partial agonist at Mu (μ) with high affinity/slow dissociation; Antagonist at Kappa (κ). Pentazocine/Nalbuphine/Butorphanol: Agonist at Kappa (κ) and Antagonist / Weak Partial Agonist at Mu (μ).',
      cellularEffect: [
        'Kappa (κ) stimulation produces spinal analgesia, dysphoria, and psychotomimetic effects (hallucinations, anxiety).',
        'Mu (μ) antagonism or partial agonism provides a "Ceiling Effect" on respiratory depression.'
      ]
    },
    primaryIndications: {
      firstLine: [
        'Buprenorphine (+ Naloxone / Suboxone): Office-based treatment of Opioid Dependence / Maintenance.',
        'Moderate-to-severe pain where lower addiction liability and ceiling on respiratory depression are desired.',
        'Butorphanol: Acute migraine headaches (nasal spray) and labor pain.'
      ],
      secondaryOrOffLabel: [
        'Nalbuphine: Obstetric analgesia (does not increase pulmonary arterial pressure/cardiac workload; treats opioid-induced pruritus).'
      ]
    },
    keyAdverseEffects: {
      common: [
        'Sedation, sweating, dizziness, nausea.'
      ],
      blackBoxOrSevere: [
        'BLACK BOX: Immediate Severe Precipitated Withdrawal if administered to an opioid-dependent patient currently taking full Mu agonists (due to competitive displacement at Mu receptors!).',
        'Psychotomimetic reactions (nightmares, depersonalization, dysphoria, anxiety from Kappa/Sigma stimulation with Pentazocine/Butorphanol).',
        'Pentazocine & Butorphanol increase systemic BP, pulmonary arterial pressure, and cardiac work (avoid in acute MI!).'
      ],
      toxicities: [
        'Buprenorphine respiratory depression is resistant to standard Naloxone doses due to very tight receptor binding; requires high doses or Doxapram.'
      ]
    },
    contraindicationsAndInteractions: {
      contraindications: [
        'Current full-agonist opioid dependence (precipitates acute withdrawal).',
        'Acute Myocardial Infarction (Pentazocine & Butorphanol increase myocardial oxygen demand and cardiac afterload; Nalbuphine is safe).',
        'Severe psychiatric disorders prone to hallucinations.'
      ],
      drugInteractions: [
        'Co-administration with full agonists (Morphine, Heroin, Fentanyl) → acute antagonism and analgesia reversal.'
      ]
    },
    highYieldClinicalPearl: {
      pearl: 'Giving a mixed agonist-antagonist (e.g., Pentazocine or Buprenorphine) to a patient addicted to Morphine/Heroin instantly triggers severe PRECIPITATED WITHDRAWAL. Pentazocine increases cardiac work; Nalbuphine does not.',
      mnemonic: 'MIXED: Mu blocked (Antagonist), Induced acute withdrawal in addicts, eXtreme dysphoria (Kappa/Sigma), Elevated cardiac workload (Pentazocine), Decreased abuse liability.',
      boardExamTriggers: ['Precipitated withdrawal after adding analgesic', 'Ceiling effect for respiratory depression', 'Suboxone sublingual naloxone formulation']
    }
  },

  {
    id: 'opioid-pure-antagonists',
    drugClass: 'Opioid Reversal Agents',
    subclass: 'Pure Opioid Receptor Antagonists',
    category: 'opioids',
    representativeAgents: [
      { generic: 'Naloxone', brand: 'Narcan', route: 'IV, IM, SC, Intranasal', prototypical: true },
      { generic: 'Naltrexone', brand: 'Vivitrol, Revia', route: 'Oral, IM depot', prototypical: true },
      { generic: 'Nalmefene', brand: 'Revex', route: 'IV, IM', prototypical: false },
      { generic: 'Methylnaltrexone / Naloxegol', brand: 'Relistor, Movantik', route: 'SC, Oral (Peripheral Mu antagonists)', prototypical: false }
    ],
    mechanismOfAction: {
      receptorLevel: 'Competitive pure antagonist at Mu (μ), Kappa (κ), and Delta (δ) opioid receptors with zero intrinsic efficacy.',
      cellularEffect: [
        'Rapidly displaces opioid agonists from receptor binding sites within 1–2 minutes.',
        'Completely abolishes opioid-induced respiratory depression, sedation, miosis, analgesia, and euphoria.'
      ]
    },
    primaryIndications: {
      firstLine: [
        'Naloxone: Acute emergency reversal of opioid overdose / toxicity & neonatal respiratory depression from maternal opioids.',
        'Naltrexone: Relapse prevention in detoxified opioid-free addicts & Alcohol Dependence (decreases cravings/dopaminergic reward).',
        'Methylnaltrexone/Naloxegol: Opioid-induced constipation (OIC) in palliative care without crossing BBB or reversing central analgesia.'
      ],
      secondaryOrOffLabel: [
        'Naloxone: Treatment of opioid-induced post-op pruritus or paralytic ileus.',
        'Naltrexone: Low-dose off-label uses in fibromyalgia and weight management (+ Bupropion = Contrave).'
      ]
    },
    keyAdverseEffects: {
      common: [
        'Acute, violent opioid withdrawal syndrome (rhinorrhea, lacrimation, yawning, piloerection, severe diaphoresis, vomiting, diarrhea, intense pain).'
      ],
      blackBoxOrSevere: [
        'BLACK BOX (Naltrexone): Dose-dependent Hepatotoxicity.',
        'Cardiovascular collapse, pulmonary edema, severe ventricular arrhythmias secondary to massive sympathetic surge upon sudden reversal of overdose.'
      ],
      toxicities: [
        'Rebound toxicity / Renarcotization: Naloxone short half-life (t1/2 ~30–60 min) is much shorter than most opioids (Morphine, Methadone); patient may relapse into coma!'
      ]
    },
    contraindicationsAndInteractions: {
      contraindications: [
        'Acute hepatitis or liver failure (Naltrexone).',
        'Active opioid dependence (unless treating life-threatening overdose where risk of death outweighs withdrawal).'
      ],
      drugInteractions: [
        'Blocks therapeutic pain relief of all opioid analgesics if administered concomitantly.'
      ]
    },
    highYieldClinicalPearl: {
      pearl: 'Naloxone has a very short half-life (30–60 min). Patients with Methadone or sustained-release opioid overdose CAN RELAPSE into fatal respiratory arrest after Naloxone wears off — always monitor for hours and use continuous infusion!',
      mnemonic: 'NARCAN: Naloxone for Acute Reversal, Renarcotization risk (monitor!), Cardiac arrhythmia from catecholamine surge, Antagonizes all receptors, No oral bioavailability (high 1st pass).',
      boardExamTriggers: ['Patient wakes up from overdose then slips back into coma', 'Naltrexone for alcohol craving reduction', 'Peripheral Mu antagonist for constipation without pain loss']
    }
  },

  // ==========================================
  // NSAIDS - SALICYLATES
  // ==========================================
  {
    id: 'nsaids-salicylates-aspirin',
    drugClass: 'Non-Steroidal Anti-Inflammatory Drugs (NSAIDs)',
    subclass: 'Salicylates (Irreversible Non-Selective COX Inhibitor)',
    category: 'nsaids',
    representativeAgents: [
      { generic: 'Aspirin (Acetylsalicylic Acid / ASA)', brand: 'Bayer, Ecotrin, Bufferin', route: 'Oral, Rectal', prototypical: true },
      { generic: 'Sodium Salicylate', brand: 'Enteric coated', route: 'Oral', prototypical: false },
      { generic: 'Diflunisal', brand: 'Dolobid', route: 'Oral (Fluorinated salicylic derivative; not antipyretic)', prototypical: false },
      { generic: 'Sulfasalazine (5-ASA + Sulfapyridine)', brand: 'Azulfidine, Salazopyrine', route: 'Oral', prototypical: false }
    ],
    mechanismOfAction: {
      receptorLevel: 'IRREVERSIBLE covalent acetylation of Serine 530 on COX-1 and Serine 516 on COX-2 enzymes.',
      cellularEffect: [
        'Inhibits Prostaglandin (PGE2, PGF2a), Prostacyclin (PGI2), and Thromboxane A2 (TXA2) synthesis.',
        'Antiplatelet action: Low dose (75–150 mg) selectively and permanently blocks platelet COX-1 TXA2 synthesis for the entire platelet lifespan (7–10 days).',
        'Antipyretic: Resets hypothalamic thermoregulatory center by blocking cytokine-induced PGE2 synthesis.',
        'High toxic doses uncouple oxidative phosphorylation in mitochondria → leads to hyperthermia and metabolic acidosis.'
      ]
    },
    primaryIndications: {
      firstLine: [
        'Low-Dose (75–150 mg/day): Secondary prevention of myocardial infarction, acute coronary syndromes, ischemic stroke, and TIA.',
        'Rheumatic Fever (Arthritis): 6–12 g/day divided (dramatically reduces fever, joint pain, ESR, and leukocytosis; not carditis).',
        'Sulfasalazine: First-line in Ulcerative Colitis & Crohn disease (bacterial cleavage in colon yields 5-ASA → LTB4 receptor blocker).'
      ],
      secondaryOrOffLabel: [
        'Mild-to-moderate somatic pain (headache, dysmenorrhea, myalgia) and fever (adults only).',
        'Chronic Gout (High doses >5 g/day act as Uricosuric; note low doses worsen gout!).',
        'Chemoprevention of Colorectal Adenocarcinoma / Colon Cancer.'
      ]
    },
    keyAdverseEffects: {
      common: [
        'Gastric irritation, epigastric distress, peptic ulceration, and occult GI bleeding (local acidity + systemic PGE2 inhibition).',
        'Tinnitus and hearing loss (earliest sign of Salicylism / chronic toxicity).'
      ],
      blackBoxOrSevere: [
        'BLACK BOX: Reye Syndrome (fatal microvesicular fatty liver change + acute fulminant encephalopathy in children/teens given aspirin during viral infections like Influenza or Varicella).',
        'Aspirin-Exacerbated Respiratory Disease / AERD (Samter Triad: Asthma + Nasal Polyps + Aspirin intolerance due to shift towards leukotriene pathway).',
        'Mixed Acid-Base Disorder: Initial Respiratory Alkalosis (medullary hyperventilation) followed by severe High Anion Gap Metabolic Acidosis.'
      ],
      toxicities: [
        'Salicylate Overdose (>200 mg/kg): Hyperpyrexia, hyperreflexia, convulsions, coma, non-cardiogenic pulmonary edema, and acute renal failure.'
      ]
    },
    contraindicationsAndInteractions: {
      contraindications: [
        'Children and adolescents (<19 years) with viral febrile illness (strict contraindication due to Reye Syndrome).',
        'Active peptic ulcer disease, bleeding disorders (hemophilia, thrombocytopenia), and G6PD deficiency (risk of hemolysis/favism).',
        'Third trimester of pregnancy (causes premature closure of fetal Ductus Arteriosus and prolongs labor/postpartum hemorrhage).'
      ],
      drugInteractions: [
        'Warfarin & Oral Anticoagulants → massive bleeding risk (displaces warfarin from albumin + inhibits prothrombin synthesis at high doses).',
        'Methotrexate → displaces MTX from protein binding and decreases renal clearance → lethal bone marrow suppression.',
        'Uricosuric agents (Probenecid) & Low-dose Aspirin (1–2 g/day) → antagonizes uric acid excretion causing severe hyperuricemia.'
      ]
    },
    highYieldClinicalPearl: {
      pearl: 'Low-dose aspirin (1-2 g/day) INHIBITS uric acid excretion (worsens gout), whereas High-dose aspirin (>5 g/day) INHIBITS uric acid reabsorption (uricosuric). For acute poisoning: Alkalinize urine with IV Sodium Bicarbonate (traps ionized salicylate in urine).',
      mnemonic: 'ASPIRIN: Asthma (Samter triad), Salicylism (tinnitus), Peptic ulcers, Intestinal bleeding, Reye syndrome in kids, Irreversible COX inhibition, Nephrotoxicity.',
      boardExamTriggers: ['Child with chickenpox given aspirin develops encephalopathy', 'Tinnitus with mixed respiratory alkalosis and metabolic acidosis', 'Urine alkalinization with NaHCO3 to treat toxicity']
    }
  },

  // ==========================================
  // NSAIDS - PROPIONIC ACID & OTHER NON-SELECTIVE
  // ==========================================
  {
    id: 'nsaids-propionic-ibuprofen-naproxen',
    drugClass: 'Non-Steroidal Anti-Inflammatory Drugs (NSAIDs)',
    subclass: 'Propionic Acid Derivatives & Acetic Acid NSAIDs',
    category: 'nsaids',
    representativeAgents: [
      { generic: 'Ibuprofen', brand: 'Advil, Motrin', route: 'Oral, IV (NeoProfen)', prototypical: true },
      { generic: 'Naproxen', brand: 'Aleve, Naprosyn', route: 'Oral (Longest t1/2 ~14 hrs; safest CV profile)', prototypical: true },
      { generic: 'Ketoprofen', brand: 'Orudis', route: 'Oral, Topical', prototypical: false },
      { generic: 'Ketorolac', brand: 'Toradol', route: 'IV, IM, Oral (Max 5 days limit due to severe renal/GI toxicity)', prototypical: true },
      { generic: 'Indomethacin', brand: 'Indocin', route: 'Oral, IV, Rectal (Potent COX + Phospholipase A2 inhibitor)', prototypical: true }
    ],
    mechanismOfAction: {
      receptorLevel: 'Reversible, competitive non-selective inhibition of Cyclooxygenase-1 (COX-1) and Cyclooxygenase-2 (COX-2).',
      cellularEffect: [
        'Suppresses peripheral synthesis of inflammatory prostaglandins (PGE2, PGI2).',
        'Indomethacin additionally inhibits neutrophil chemotaxis and cell motility.'
      ]
    },
    primaryIndications: {
      firstLine: [
        'First-line in Osteoarthritis, Rheumatoid Arthritis, and Acute Musculoskeletal Pain / Sprains.',
        'Primary Dysmenorrhea (PGF2a reduction relieves uterine contractions and cramping).',
        'Acute Gouty Arthritis Flare: Indomethacin, Naproxen, or Ibuprofen are first-line.',
        'Patent Ductus Arteriosus (PDA) Closure in premature neonates: IV Indomethacin or IV Ibuprofen.'
      ],
      secondaryOrOffLabel: [
        'Ketorolac: Severe acute post-operative pain management (opioid-sparing analgesic; STRICT maximum 5 days duration).',
        'Ankylosing Spondylitis and Barometric Headaches: Indomethacin is prototypical drug of choice.'
      ]
    },
    keyAdverseEffects: {
      common: [
        'Dyspepsia, gastritis, peripheral edema, fluid retention (due to renal Na+/water retention).'
      ],
      blackBoxOrSevere: [
        'BLACK BOX: Increased risk of serious cardiovascular thrombotic events (myocardial infarction and stroke).',
        'BLACK BOX: Serious, life-threatening gastrointestinal bleeding, ulceration, and perforation.',
        'Acute Kidney Injury / Hemodynamically mediated renal failure (blocks afferent arteriolar PGE2 vasodilation → unopposed Angiotensin II constriction).',
        'Indomethacin specific: Severe frontal headaches (up to 50% of patients), dizziness, depression, hallucinations, psychosis, and corneal deposits.'
      ],
      toxicities: [
        'Analgesic Nephropathy / Papillary Necrosis on chronic long-term combined analgesic abuse.'
      ]
    },
    contraindicationsAndInteractions: {
      contraindications: [
        'Immediate post-operative period following Coronary Artery Bypass Graft (CABG) surgery (absolute black box contraindication).',
        'Chronic kidney disease (eGFR <30), volume depletion, decompensated heart failure.',
        'Active peptic ulceration or recent GI bleeding.'
      ],
      drugInteractions: [
        'ACE Inhibitors / ARBs + Diuretics + NSAIDs = "The Triple Whammy" (precipitates acute renal failure).',
        'Lithium → NSAIDs decrease renal clearance, spiking toxic serum Lithium levels.',
        'Antihypertensives (Beta-blockers, ACEIs) → blunted blood pressure lowering effect.'
      ]
    },
    highYieldClinicalPearl: {
      pearl: 'Indomethacin closes Patent Ductus Arteriosus (PDA: "Come IN-domethacin and Close the door"), whereas PGE1/Alprostadil keeps it open ("kEEp open with prostaglandin E"). Ketorolac MUST NOT exceed 5 days due to extreme gastrointestinal and renal toxicity.',
      mnemonic: 'INDOMETHACIN: Inhibits PDA, Neuropsychiatric effects (frontal headaches/psychosis), Decreases renal flow, Opioid alternative in gout, Mucosal ulcers.',
      boardExamTriggers: ['Neonatal murmur closed with IV indomethacin', 'Triple whammy renal failure: ACEI + Diuretic + NSAID', 'Ketorolac restricted to 5-day limit']
    }
  },

  // ==========================================
  // NSAIDS - PHENYLACETIC & OXICAMS
  // ==========================================
  {
    id: 'nsaids-diclofenac-oxicams',
    drugClass: 'Non-Steroidal Anti-Inflammatory Drugs (NSAIDs)',
    subclass: 'Phenylacetic Acids (Diclofenac) & Oxicams (Piroxicam/Meloxicam)',
    category: 'nsaids',
    representativeAgents: [
      { generic: 'Diclofenac', brand: 'Voltaren, Cataflam', route: 'Oral, Topical gel, IM, Ophthalmic drops', prototypical: true },
      { generic: 'Piroxicam', brand: 'Feldene', route: 'Oral (Very long t1/2 ~45 hrs due to enterohepatic cycling)', prototypical: true },
      { generic: 'Meloxicam', brand: 'Mobic', route: 'Oral (Preferential COX-2 > COX-1 at lower doses)', prototypical: false },
      { generic: 'Tenoxicam', brand: 'Mobiflex', route: 'Oral, IM, IV', prototypical: false }
    ],
    mechanismOfAction: {
      receptorLevel: 'Reversible non-selective to preferential COX-2 inhibition. Diclofenac also increases incorporation of arachidonic acid into triglycerides.',
      cellularEffect: [
        'Reduces both Prostaglandin and Leukotriene generation.',
        'Diclofenac concentrates four-fold (4x) higher in synovial fluid compared to plasma.',
        'Piroxicam exhibits extensive enterohepatic recirculation, leading to a 45–50 hour half-life.'
      ]
    },
    primaryIndications: {
      firstLine: [
        'Diclofenac: Osteoarthritis, Rheumatoid arthritis, Ankylosing spondylitis, acute gout, and post-operative ocular inflammation (eye drops).',
        'Meloxicam & Piroxicam: Chronic osteoarthritis and rheumatoid arthritis requiring once-daily dosing.'
      ],
      secondaryOrOffLabel: [
        'Topical Diclofenac Gel: Localized knee/hand osteoarthritis with minimal systemic GI absorption.',
        'Actinic keratosis (topical Diclofenac 3% gel).'
      ]
    },
    keyAdverseEffects: {
      common: [
        'Epigastric pain, nausea, fluid retention, transaminitis (Diclofenac).'
      ],
      blackBoxOrSevere: [
        'BLACK BOX: Diclofenac causes significant elevation in serum liver transaminases (ALT/AST) >3x normal in ~15% of patients (requires periodic LFT monitoring).',
        'Piroxicam carries the highest incidence of severe upper GI ulceration and Stevens-Johnson Syndrome (SJS/TEN) among non-selective NSAIDs due to ultra-long half-life.'
      ],
      toxicities: [
        'Hepatotoxicity with Diclofenac; severe gastrointestinal hemorrhage with Piroxicam.'
      ]
    },
    contraindicationsAndInteractions: {
      contraindications: [
        'Pre-existing hepatic impairment or active liver disease (Diclofenac).',
        'Patients with active GI bleeding, peptic ulcer, or high cardiovascular thrombotic risk.'
      ],
      drugInteractions: [
        'Hepatotoxic drugs (e.g., Acetaminophen, Alcohol, Methotrexate) → synergistically worsen liver enzyme elevations with Diclofenac.',
        'Oral anticoagulants → increased bleeding risk.'
      ]
    },
    highYieldClinicalPearl: {
      pearl: 'Diclofenac concentrates 4x higher in synovial fluid than plasma (ideal for joint disease) but has the highest rate of transaminitis/hepatotoxicity among common NSAIDs. Piroxicam has the longest half-life (45h) due to enterohepatic circulation.',
      mnemonic: 'OXICAMS: Once-daily dosing, eXtended half-life (45 hrs), Increased GI ulcer risk, Concentrates in joints, Autoimmune arthritis.',
      boardExamTriggers: ['Patient on NSAID develops ALT/AST elevation (Diclofenac)', 'Once-daily NSAID with highest ulcer risk (Piroxicam)', 'Topical NSAID gel for localized knee arthritis']
    }
  },

  // ==========================================
  // NSAIDS - SELECTIVE COX-2 INHIBITORS
  // ==========================================
  {
    id: 'nsaids-selective-cox2-celecoxib',
    drugClass: 'Selective COX-2 Inhibitors (Coxibs)',
    subclass: 'Diaryl-substituted Pyrazoles',
    category: 'nsaids',
    representativeAgents: [
      { generic: 'Celecoxib', brand: 'Celebrex', route: 'Oral', prototypical: true },
      { generic: 'Rofecoxib (Withdrawn)', brand: 'Vioxx (Withdrawn due to high MI/stroke rate)', route: 'Oral', prototypical: false }
    ],
    mechanismOfAction: {
      receptorLevel: 'Selective reversible inhibition of the inducible Cyclooxygenase-2 (COX-2) isoenzyme with minimal to no inhibition of constitutive COX-1 at therapeutic doses.',
      cellularEffect: [
        'Suppresses inflammatory PGE2 and endothelial PGI2 (prostacyclin) synthesis without inhibiting platelet COX-1 Thromboxane A2 (TXA2).',
        'Spares gastric cytoprotective prostaglandins and does NOT inhibit platelet aggregation or prolong bleeding time.'
      ]
    },
    primaryIndications: {
      firstLine: [
        'Osteoarthritis, Rheumatoid Arthritis, and Ankylosing Spondylitis in patients with high risk of GI bleeding or history of peptic ulcers.'
      ],
      secondaryOrOffLabel: [
        'Reduction of adenomatous colorectal polyps in Familial Adenomatous Polyposis (FAP).',
        'Acute post-operative analgesia and primary dysmenorrhea.'
      ]
    },
    keyAdverseEffects: {
      common: [
        'Peripheral edema, hypertension, dyspepsia.'
      ],
      blackBoxOrSevere: [
        'BLACK BOX: Significantly increased risk of serious cardiovascular thrombotic events, myocardial infarction, and stroke (due to unopposed platelet TXA2 prothrombotic vasoconstriction while endothelial protective PGI2 is blocked!).',
        'BLACK BOX: Serious GI ulceration and bleeding (lower than non-selective NSAIDs, but risk remains if combined with aspirin).',
        'Sulfonamide cross-allergy: Celecoxib contains a sulfonamide moiety and can trigger severe allergic skin rashes (Stevens-Johnson syndrome).'
      ],
      toxicities: [
        'Hypertensive emergency and thrombotic vascular occlusions.'
      ]
    },
    contraindicationsAndInteractions: {
      contraindications: [
        'Known allergy to Sulfonamides ("sulfa" allergy).',
        'Patients undergoing CABG surgery or with established ischemic heart disease / stroke.',
        'Severe hepatic or renal impairment.'
      ],
      drugInteractions: [
        'CYP2C9 inhibitors (Fluconazole) → double plasma celecoxib concentrations.',
        'Aspirin co-administration → completely eliminates the gastroprotective benefit of Celecoxib and multiplies GI ulcer risk.'
      ]
    },
    highYieldClinicalPearl: {
      pearl: 'Celecoxib spares COX-1 (protects stomach and platelets), but selective COX-2 inhibition tips the vascular balance toward Thromboxane A2 (platelet aggregation) over Prostacyclin (vasodilation), increasing Thrombosis/MI risk. Contains a SULFA group!',
      mnemonic: 'CELECOXIB: COX-2 selective, Endothelial PGI2 down (↑ MI risk), Low GI ulcer rate, Eliminates FAP polyps, Cross-reacts with SULFA allergy, Zero antiplatelet effect.',
      boardExamTriggers: ['NSAID safe for stomach that triggers sulfa allergy rash', 'Patient with history of ulcer needing arthritis treatment', 'Mechanism of prothrombotic risk: PGI2 down while TXA2 intact']
    }
  },

  // ==========================================
  // NSAIDS - SELECTIVE COX-3 / PARA-AMINOPHENOL
  // ==========================================
  {
    id: 'nsaids-cox3-paracetamol',
    drugClass: 'Analgesic & Antipyretic (Non-Opioid, Non-NSAID)',
    subclass: 'Para-Aminophenol Derivatives (Selective Central COX-3 / Peroxidase Inhibitor)',
    category: 'nsaids',
    representativeAgents: [
      { generic: 'Paracetamol / Acetaminophen (APAP)', brand: 'Tylenol, Panadol, Ofirmev (IV)', route: 'Oral, Rectal, IV', prototypical: true },
      { generic: 'Metamizole (Dipyrone)', brand: 'Novalgin (Withdrawn in US/UK due to fatal agranulocytosis)', route: 'Oral, IV', prototypical: false }
    ],
    mechanismOfAction: {
      receptorLevel: 'Reversible central inhibition of COX-3 / central cyclooxygenase and peroxidase enzymes in the brain and spinal cord.',
      cellularEffect: [
        'Blocks central PGE2 synthesis in hypothalamic heat-regulating center and thalamic pain pathways.',
        'Inactivated by high concentrations of lipid peroxides present in peripheral inflamed tissues → lacks meaningful peripheral anti-inflammatory activity.',
        'Does NOT inhibit peripheral COX-1 or COX-2: no GI mucosal injury, no antiplatelet action, no renal vasodilation blockade, no uric acid effect.'
      ]
    },
    primaryIndications: {
      firstLine: [
        'First-line analgesic and antipyretic of choice in: Children with febrile viral illness (avoids Reye syndrome), Pregnancy & Lactation.',
        'Patients with Peptic Ulcer Disease, Gastritis, Hemophilia, Bleeding disorders, Gout, or Aspirin-induced Asthma (AERD).',
        'First-line mild-to-moderate Osteoarthritis of the knee/hip.'
      ],
      secondaryOrOffLabel: [
        'IV Paracetamol (Ofirmev) for perioperative multimodal pain management.'
      ]
    },
    keyAdverseEffects: {
      common: [
        'Extremely well tolerated at recommended therapeutic doses (<4 g/day in adults).'
      ],
      blackBoxOrSevere: [
        'BLACK BOX: Fatal Acute Hepatic Failure / Centrilobular Hepatic Necrosis and Nephrotoxicity upon acute overdose (>10 g in adults, >150 mg/kg in children).',
        'Rare: Severe cutaneous adverse reactions (Stevens-Johnson syndrome, TEN).'
      ],
      toxicities: [
        'APAP Toxicity Pathway: Therapeutic APAP (95%) is glucuronidated/sulfated. 5% is metabolized by CYP2E1 to toxic N-acetyl-p-benzoquinone imine (NAPQI). Glutathione neutralizes NAPQI. In overdose, Glutathione is DEPLETED → NAPQI binds hepatic proteins causing centrilobular necrosis!'
      ]
    },
    contraindicationsAndInteractions: {
      contraindications: [
        'Severe active hepatic disease or severe acute liver failure.',
        'Chronic severe alcoholism (CYP2E1 is induced + basal glutathione stores are depleted).'
      ],
      drugInteractions: [
        'Chronic Ethanol / Alcoholism & Isoniazid → induce CYP2E1, drastically increasing toxic NAPQI generation even at lower doses.',
        'Warfarin (high chronic APAP doses >2 g/day inhibit warfarin metabolism, slightly raising INR).'
      ]
    },
    highYieldClinicalPearl: {
      pearl: 'Paracetamol has NO anti-inflammatory or antiplatelet activity. In overdose, antidote is N-ACETYLCYSTEINE (NAC) given IV or orally within 8 hours to replenish hepatic GLUTATHIONE stores and detoxify NAPQI.',
      mnemonic: 'PARACETAMOL: Pure Antipyretic/Analgesic, Anti-inflammatory Absent, Reye syndrome zero risk, Antidote is N-Acetylcysteine, Centrilobular necrosis, CYP2E1 converts to NAPQI, Tolerated in pregnancy & ulcers.',
      boardExamTriggers: ['Child with influenza needs fever control (APAP vs Aspirin)', 'Patient with peptic ulcer needing pain relief', 'Antidote for acetaminophen toxicity: N-acetylcysteine']
    }
  },

  // ==========================================
  // DMARDS - CONVENTIONAL SYNTHETIC (CSDMARDS)
  // ==========================================
  {
    id: 'dmards-methotrexate',
    drugClass: 'Disease-Modifying Anti-Rheumatic Drugs (DMARDs)',
    subclass: 'Antimetabolite / Folate Antagonist (csDMARD)',
    category: 'dmards',
    representativeAgents: [
      { generic: 'Methotrexate (MTX)', brand: 'Trexall, Rasuvo, Otrexup', route: 'Oral, SC weekly (NOT daily!)', prototypical: true }
    ],
    mechanismOfAction: {
      receptorLevel: 'Inhibits Dihydrofolate Reductase (DHFR) and Aminoimidazole-4-carboxamide ribonucleotide (AICAR) transformylase.',
      cellularEffect: [
        'AICAR accumulation leads to extracellular accumulation of Adenosine, a potent endogenous anti-inflammatory mediator acting on A2A receptors.',
        'Suppresses purine synthesis, pyrimidine synthesis, and blocks T-cell and B-cell proliferation.'
      ]
    },
    primaryIndications: {
      firstLine: [
        'FIRST-LINE ANCHOR csDMARD for moderate-to-severe Rheumatoid Arthritis (retards radiographic joint destruction).',
        'Severe Psoriasis and Psoriatic Arthritis.'
      ],
      secondaryOrOffLabel: [
        'Ectopic pregnancy medical termination (high single dose).',
        'Juvenile Idiopathic Arthritis, Systemic Lupus Erythematosus (SLE), and maintenance in Vasculitis.'
      ]
    },
    keyAdverseEffects: {
      common: [
        'Nausea, oral mucositis / aphthous ulcers, alopecia, fatigue (mitigated by daily Folic Acid supplementation).'
      ],
      blackBoxOrSevere: [
        'BLACK BOX: Hepatotoxicity & Progressive Hepatic Fibrosis/Cirrhosis (requires baseline and regular LFTs).',
        'BLACK BOX: Bone Marrow Suppression (pancytopenia, leukopenia, thrombocytopenia).',
        'BLACK BOX: Acute Interstitial Pneumonitis / Pulmonary Fibrosis (presents with dry cough, dyspnea, fever).',
        'BLACK BOX: Severe Teratogenicity & Embryofetal Lethality (causes neural tube defects and skeletal malformations).'
      ],
      toxicities: [
        'Acute Methotrexate toxicity rescued with LEUCOVORIN (Folinic acid, bypassing DHFR) and Glucarpidase.'
      ]
    },
    contraindicationsAndInteractions: {
      contraindications: [
        'Pregnancy & Lactation (absolute category X).',
        'Pre-existing severe liver disease, chronic alcoholism, active hepatitis, severe bone marrow aplasia.',
        'Severe renal impairment (MTX is eliminated 80–90% by kidneys).'
      ],
      drugInteractions: [
        'NSAIDs, Salicylates, Probenecid, Penicillins, Bactrim (TMP-SMX) → compete for organic anion renal tubular secretion → MTX toxicity / pancytopenia!'
      ]
    },
    highYieldClinicalPearl: {
      pearl: 'Methotrexate is administered ONCE WEEKLY (never daily for RA). Always co-prescribe daily Folic Acid (1-5 mg/day) to prevent oral ulcers and GI side effects. In acute toxicity, rescue immediately with LEUCOVORIN.',
      mnemonic: 'METHO: Mouth ulcers/Mucositis, Embryotoxic, Teratogenic, Hepatotoxicity, Once-weekly dosing (Folic acid rescue: Leucovorin).',
      boardExamTriggers: ['Anchor drug in RA', 'Folic acid prescribed alongside weekly dose', 'Lethal bone marrow suppression when combined with TMP-SMX or NSAIDs']
    }
  },

  {
    id: 'dmards-leflunomide',
    drugClass: 'Disease-Modifying Anti-Rheumatic Drugs (DMARDs)',
    subclass: 'Pyrimidine Synthesis Inhibitor (csDMARD)',
    category: 'dmards',
    representativeAgents: [
      { generic: 'Leflunomide', brand: 'Arava', route: 'Oral (Active metabolite teriflunomide/A77 1726)', prototypical: true }
    ],
    mechanismOfAction: {
      receptorLevel: 'Reversibly inhibits Dihydroorotate Dehydrogenase (DHODH), a key rate-limiting mitochondrial enzyme in de novo pyrimidine synthesis.',
      cellularEffect: [
        'Arrests rapidly proliferating activated autoimmune T-lymphocytes and B-lymphocytes in the G1 phase of the cell cycle.',
        'Suppresses autoantibody production and pro-inflammatory cytokine secretion.'
      ]
    },
    primaryIndications: {
      firstLine: [
        'Active moderate-to-severe Rheumatoid Arthritis (as alternative to or combination with Methotrexate).'
      ],
      secondaryOrOffLabel: [
        'Psoriatic Arthritis and Systemic Sclerosis.'
      ]
    },
    keyAdverseEffects: {
      common: [
        'Diarrhea (most common, up to 20%), reversible alopecia, weight loss, rash.'
      ],
      blackBoxOrSevere: [
        'BLACK BOX: Severe Hepatotoxicity and acute liver necrosis (monitored monthly for first 6 months).',
        'BLACK BOX: Teratogenicity & Fetal Death (extremely long half-life ~2 weeks; remains in body for up to 2 years!).',
        'New-onset or worsening Hypertension (check BP regularly).'
      ],
      toxicities: [
        'Drug accumulation in pregnancy requiring emergency accelerated elimination protocol.'
      ]
    },
    contraindicationsAndInteractions: {
      contraindications: [
        'Pregnancy, planning pregnancy (both females and males), or breastfeeding (Category X).',
        'Severe preexisting hepatic impairment or severe immunodeficiency.'
      ],
      drugInteractions: [
        'Hepatotoxic agents (Methotrexate, Alcohol) → synergistic liver toxicity.',
        'Cholestyramine / Activated Charcoal: Used therapeutically to bind the drug in GI tract for the 11-day washout protocol.'
      ]
    },
    highYieldClinicalPearl: {
      pearl: 'Leflunomide inhibits Dihydroorotate Dehydrogenase. Its active metabolite undergoes extensive biliary recirculation and takes up to 2 YEARS to clear unless washed out with CHOLESTYRAMINE (8g TID for 11 days).',
      mnemonic: 'LEFLUNOMIDE: Liver toxicity, Enterohepatic circulation (2-year clearance), Fetal damage (Category X), Low pyrimidines (DHODH inhibitor), Upset stomach/diarrhea, Need Cholestyramine washout.',
      boardExamTriggers: ['Inhibits dihydroorotate dehydrogenase', 'Woman on RA medication wants to get pregnant: 11-day cholestyramine washout', 'New onset hypertension with diarrhea']
    }
  },

  {
    id: 'dmards-hydroxychloroquine-sulfasalazine',
    drugClass: 'Disease-Modifying Anti-Rheumatic Drugs (DMARDs)',
    subclass: 'Antimalarial (HCQ) & Aminosalicylate (Sulfasalazine)',
    category: 'dmards',
    representativeAgents: [
      { generic: 'Hydroxychloroquine (HCQ)', brand: 'Plaquenil', route: 'Oral', prototypical: true },
      { generic: 'Sulfasalazine', brand: 'Azulfidine', route: 'Oral', prototypical: true }
    ],
    mechanismOfAction: {
      receptorLevel: 'HCQ: Weak base that accumulates in intracellular lysosomes, increasing lysosomal pH, inhibiting antigen processing by APCs and toll-like receptor (TLR-7/9) signaling. Sulfasalazine: Cleaved by colonic flora into 5-ASA (anti-inflammatory) + Sulfapyridine (inhibits cytokine transcription).',
      cellularEffect: [
        'HCQ: Stabilizes lysosomal membranes and decreases T-lymphocyte activation without causing significant myelosuppression.',
        'Sulfasalazine: Inhibits leukotriene B4 (LTB4) synthesis and NF-kB activation.'
      ]
    },
    primaryIndications: {
      firstLine: [
        'HCQ: FIRST-LINE foundational treatment for Systemic Lupus Erythematosus (SLE - reduces flares, renal nephritis, and mortality) & mild Rheumatoid Arthritis.',
        'Sulfasalazine: Rheumatoid Arthritis (component of "Triple Therapy": MTX + SSZ + HCQ) & Inflammatory Bowel Disease (Ulcerative Colitis).'
      ],
      secondaryOrOffLabel: [
        'Sjögren syndrome and discoid lupus erythematosus.'
      ]
    },
    keyAdverseEffects: {
      common: [
        'HCQ: Mild nausea, headache, skin hyperpigmentation (slate-gray/blue-black discoloration on shins/palate).',
        'Sulfasalazine: Orange-yellow discoloration of urine and soft contact lenses, dyspepsia, headache.'
      ],
      blackBoxOrSevere: [
        'HCQ Retinal Toxicity / Retinopathy: Irreversible bilateral maculopathy with "Bulls-eye Macula" (requires baseline and annual automated visual field testing + OCT).',
        'Sulfasalazine: Hemolytic anemia in G6PD deficiency, agranulocytosis, reversible male oligospermia/infertility.'
      ],
      toxicities: [
        'Cardiotoxicity (QT prolongation, cardiomyopathy) with chloroquine/HCQ overdose.'
      ]
    },
    contraindicationsAndInteractions: {
      contraindications: [
        'Pre-existing retinal maculopathy (for HCQ).',
        'Sulfa allergy or Salicylate hypersensitivity, intestinal/urinary obstruction, G6PD deficiency (for Sulfasalazine).'
      ],
      drugInteractions: [
        'QT-prolonging agents + HCQ → additive arrhythmia risk.',
        'Sulfasalazine reduces oral absorption of Digoxin and Folic Acid.'
      ]
    },
    highYieldClinicalPearl: {
      pearl: 'Hydroxychloroquine requires regular ophthalmology exams to detect irreversible "Bull\'s-eye Maculopathy". Sulfasalazine causes reversible male infertility and harmless orange urine/tears.',
      mnemonic: 'PLAQUENIL: Pigmentary retinopathy ("Bulls-eye"), Lupus life-saver, Autoimmune lysosomal pH increase, QT prolongation risk, No marrow suppression (safest DMARD in pregnancy!).',
      boardExamTriggers: ['Bulls-eye macula on eye exam', 'Orange-yellow bodily secretions (Sulfasalazine)', 'Triple therapy in RA: Methotrexate + Sulfasalazine + Hydroxychloroquine']
    }
  },

  // ==========================================
  // DMARDS - BIOLOGIC DMARDS (BDMARDS)
  // ==========================================
  {
    id: 'dmards-biologics-tnf-cd20',
    drugClass: 'Biologic DMARDs (bDMARDs)',
    subclass: 'TNF-α Inhibitors & Anti-CD20 Monoclonal Antibodies',
    category: 'dmards',
    representativeAgents: [
      { generic: 'Infliximab', brand: 'Remicade', route: 'IV infusion (Chimeric IgG1 anti-TNF mAb)', prototypical: true },
      { generic: 'Etanercept', brand: 'Enbrel', route: 'SC injection (Soluble TNF decoy receptor fusion protein)', prototypical: true },
      { generic: 'Adalimumab', brand: 'Humira', route: 'SC injection (Fully human anti-TNF mAb)', prototypical: true },
      { generic: 'Rituximab', brand: 'Rituxan', route: 'IV infusion (Anti-CD20 chimeric mAb)', prototypical: true }
    ],
    mechanismOfAction: {
      receptorLevel: 'Anti-TNF: Infliximab/Adalimumab bind soluble and transmembrane TNF-α; Etanercept is a recombinant fusion protein (TNF receptor 2 + IgG1 Fc) that sequesters TNF-α and TNF-β. Rituximab: Binds CD20 on pre-B and mature B lymphocytes → complement-dependent cytotoxicity (CDC) and apoptosis.',
      cellularEffect: [
        'Suppresses TNF-mediated downstream induction of IL-1, IL-6, adhesion molecules, and synovial matrix metalloproteinases.',
        'Rituximab rapidly depletions circulating CD20+ B-lymphocyte clones (plasma cells lack CD20 and are spared).'
      ]
    },
    primaryIndications: {
      firstLine: [
        'Moderate-to-severe active Rheumatoid Arthritis refractory to Methotrexate / csDMARDs.',
        'Ankylosing Spondylitis, Psoriatic Arthritis, Plaque Psoriasis, and Inflammatory Bowel Disease (Infliximab/Adalimumab for Crohn & UC; NOT Etanercept for IBD!).',
        'Rituximab: Refractory RA (combined with MTX), Granulomatosis with Polyangiitis (GPA/Wegener), and Non-Hodgkin Lymphoma.'
      ],
      secondaryOrOffLabel: [
        'Behçet disease uveitis and severe refractory pyoderma gangrenosum.'
      ]
    },
    keyAdverseEffects: {
      common: [
        'Injection site reactions (erythema/itching), infusion reactions (chills, urticaria, fever), upper respiratory infections.'
      ],
      blackBoxOrSevere: [
        'BLACK BOX: Severe Opportunistic Infections & Reactivation of Latent Tuberculosis (TB - TNF is essential for maintaining granulomas; ALWAYS screen with PPD / QuantiFERON prior to start!).',
        'BLACK BOX: Reactivation of Hepatitis B Virus (HBV).',
        'BLACK BOX: Progressive Multifocal Leukoencephalopathy / PML (JC virus reactivation with Rituximab).',
        'Demyelinating CNS diseases (Multiple Sclerosis worsening) and exacerbation of congestive heart failure (NYHA Class III/IV).'
      ],
      toxicities: [
        'Disseminated fungal infections (Histoplasmosis, Coccidioidomycosis) and bacterial sepsis.'
      ]
    },
    contraindicationsAndInteractions: {
      contraindications: [
        'Active untreated Tuberculosis or untreated systemic fungal/bacterial infection.',
        'Active Hepatitis B infection, severe heart failure (NYHA Class III/IV), demyelinating disease history.',
        'Concurrent administration of Live Attenuated Vaccines (MMR, Varicella, Yellow fever).'
      ],
      drugInteractions: [
        'Do NOT combine multiple biologic DMARDs (e.g. Infliximab + Anakinra or Abatacept) due to extreme infection risk.',
        'Methotrexate co-prescription reduces anti-drug antibody formation against chimeric Infliximab.'
      ]
    },
    highYieldClinicalPearl: {
      pearl: 'TNF is mandatory to maintain granulomas intact. Blocking TNF causes granuloma breakdown and DISSEMINATED TB REACTIVATION. Must screen with PPD / IGRA before initiation! Etanercept is a fake/decoy receptor (TNF-R fusion), NOT effective for IBD.',
      mnemonic: 'TNF BLOCKED: Tuberculosis reactivation, No live vaccines, Fungal infections (Histoplasma), B-cell lymphoma risk, Lowers joint erosion, Heart failure exacerbation, Etanercept = Decoy receptor.',
      boardExamTriggers: ['Latent TB reactivation after starting RA biologic', 'Etanercept mechanism: recombinant receptor fusion protein', 'PPD or IGRA screening before initiating biologic therapy']
    }
  },

  // ==========================================
  // GOUT - ACUTE ATTACK TREATMENT
  // ==========================================
  {
    id: 'gout-acute-colchicine-nsaids',
    drugClass: 'Anti-Gout Drugs',
    subclass: 'Acute Gouty Arthritis Flare Regimen (Tubulin Inhibitor & NSAIDs)',
    category: 'gout',
    representativeAgents: [
      { generic: 'Colchicine', brand: 'Colcrys', route: 'Oral (Plant alkaloid from Colchicum autumnale / Meadow saffron)', prototypical: true },
      { generic: 'Indomethacin / Naproxen', brand: 'Indocin / Aleve', route: 'Oral', prototypical: true },
      { generic: 'Prednisone / Intra-articular Methylprednisolone', brand: 'Deltasone / Depo-Medrol', route: 'Oral, Intra-articular', prototypical: true }
    ],
    mechanismOfAction: {
      receptorLevel: 'Colchicine: Binds intracellular Tubulin heterodimers and prevents microtubule polymerization.',
      cellularEffect: [
        'Inhibits neutrophil chemotaxis, motility, degranulation, and phagocytosis of monosodium urate (MSU) crystals.',
        'Inhibits the NLRP3 inflammasome and blocks Interleukin-1β (IL-1β) cleavage and secretion.',
        'Arrests cell division in Metaphase (mitotic spindle poison).'
      ]
    },
    primaryIndications: {
      firstLine: [
        'Acute Gouty Arthritis Flare: First-line when started within 24–36 hours of symptom onset (Colchicine or high-dose NSAID).',
        'Familial Mediterranean Fever / FMF (prophylaxis against recurrent serositis and secondary AA Amyloidosis).',
        'Prophylaxis against acute flare when initiating Urate-Lowering Therapy (Allopurinol).'
      ],
      secondaryOrOffLabel: [
        'Acute and recurrent Pericarditis (Colchicine added to aspirin/NSAIDs halves recurrence rates).'
      ]
    },
    keyAdverseEffects: {
      common: [
        'Gastrointestinal toxicity: Severe watery diarrhea, crampy abdominal pain, nausea, vomiting (occurs in up to 80% at high doses due to rapid turnover of intestinal epithelial cells).'
      ],
      blackBoxOrSevere: [
        'Neuromyopathy and Rhabdomyolysis (especially when co-administered with Statins or in renal failure).',
        'Bone Marrow Aplasia (severe leukopenia, thrombocytopenia) in acute colchicine overdose.',
        'Alopecia and peripheral neuropathy on chronic use.'
      ],
      toxicities: [
        'Acute fatal overdose: Multi-organ failure, refractory shock, and ascending paralysis with no specific antidote.'
      ]
    },
    contraindicationsAndInteractions: {
      contraindications: [
        'Severe renal or hepatic impairment combined with strong P-gp or CYP3A4 inhibitors (fatal toxicity!).',
        'Pregnancy (teratogenic / mitotic spindle arrest).'
      ],
      drugInteractions: [
        'Strong CYP3A4 & P-glycoprotein inhibitors (Clarithromycin, Ketoconazole, Verapamil, Cyclosporine) → massive ↑ in colchicine blood levels.',
        'HMG-CoA Reductase Inhibitors (Statins) + Colchicine → markedly heightened risk of Rhabdomyolysis and myopathy.'
      ]
    },
    highYieldClinicalPearl: {
      pearl: 'Colchicine does NOT lower serum uric acid! It only halts leukocyte migration and crystal phagocytosis. Hallmark toxicity is SEVERE DIARRHEA and neuromyopathy. Also first-line for Familial Mediterranean Fever (prevents Amyloidosis).',
      mnemonic: 'COLCHICINE: Chemo-attractant inhibitor, Overdose diarrhea, Leukocyte tubulin arrest, Cardioprotective in pericarditis, Hepatorenal danger with CYP3A4, Inflammasome / IL-1β blocker, No effect on serum uric acid.',
      boardExamTriggers: ['Diarrhea as dose-limiting toxicity', 'Tubulin polymerization inhibition', 'FMF prophylaxis against AA amyloidosis', 'Do NOT start/stop urate-lowering drugs during acute attack']
    }
  },

  // ==========================================
  // GOUT - CHRONIC PROPHYLAXIS (XOI & URICOSURICS)
  // ==========================================
  {
    id: 'gout-chronic-allopurinol-uricosurics',
    drugClass: 'Anti-Gout Drugs',
    subclass: 'Chronic Urate-Lowering Therapy (Xanthine Oxidase Inhibitors & Uricosurics)',
    category: 'gout',
    representativeAgents: [
      { generic: 'Allopurinol', brand: 'Zyloprim, Aloprim', route: 'Oral, IV (Purine analogue; active metabolite Oxypurinol/Alloxanthine)', prototypical: true },
      { generic: 'Febuxostat', brand: 'Uloric', route: 'Oral (Non-purine selective XOI)', prototypical: false },
      { generic: 'Probenecid', brand: 'Benemid', route: 'Oral (URAT1 / GLUT9 uricosuric)', prototypical: true },
      { generic: 'Pegloticase / Rasburicase', brand: 'Krystexxa / Elitek', route: 'IV (Recombinant Urate Oxidase enzyme)', prototypical: false }
    ],
    mechanismOfAction: {
      receptorLevel: 'Allopurinol & Febuxostat: Inhibit Xanthine Oxidase (XO), blocking oxidation of Hypoxanthine → Xanthine → Uric Acid. Probenecid: Inhibits URAT1 transporter in proximal convoluted tubule (PCT), blocking uric acid reabsorption.',
      cellularEffect: [
        'Decreases total serum and urinary uric acid concentration, dissolving existing tophi and preventing new crystal deposition.',
        'Pegloticase/Rasburicase: Converts insoluble uric acid into soluble Allantoin, excreted freely in urine.'
      ]
    },
    primaryIndications: {
      firstLine: [
        'FIRST-LINE Chronic Urate-Lowering Therapy (ULT) for Gout with: ≥2 flares/year, Tophi, Urate Nephropathy, or Radiographic Joint Damage.',
        'Tumor Lysis Syndrome (TLS) Prevention during chemotherapy for leukemia/lymphoma (Allopurinol or Rasburicase).',
        'Probenecid: Gout with underexcretion of uric acid (<800 mg/24h) and preserved renal function.'
      ],
      secondaryOrOffLabel: [
        'Probenecid co-administered with Penicillin or Cefazolin to prolong antibiotic half-life by blocking renal tubular secretion.',
        'Pegloticase: Refractory, destructive chronic tophaceous gout.'
      ]
    },
    keyAdverseEffects: {
      common: [
        'Precipitation of an ACUTE gout flare upon initiating therapy (due to rapid dissolution and remodeling of crystal deposits; MUST co-prescribe prophylactic Colchicine or NSAID for 3–6 months!).',
        'GI upset, maculopapular rash.'
      ],
      blackBoxOrSevere: [
        'BLACK BOX (Allopurinol): Allopurinol Hypersensitivity Syndrome / AHS (DRESS syndrome, Stevens-Johnson Syndrome, TEN, hepatitis, eosinophilia, acute renal failure). Strongly associated with HLA-B*5801 allele (screen Han Chinese, Thai, and Korean ancestry!).',
        'BLACK BOX (Febuxostat): Increased risk of cardiovascular death compared to allopurinol.',
        'Probenecid: Uric acid kidney stones (nephrolithiasis) and precipitation of acute gout.'
      ],
      toxicities: [
        'Life-threatening exfoliative dermatitis with allopurinol; severe hemolysis in G6PD deficiency with Rasburicase.'
      ]
    },
    contraindicationsAndInteractions: {
      contraindications: [
        'Positive HLA-B*5801 allele (Allopurinol).',
        'History of uric acid nephrolithiasis / renal stones or severe renal failure (eGFR <30) (Probenecid).',
        'G6PD Deficiency (Rasburicase/Pegloticase cause methemoglobinemia and severe hemolysis).'
      ],
      drugInteractions: [
        'CRITICAL BOARD INTERACTION: Azathioprine & 6-Mercaptopurine (6-MP) are metabolized by Xanthine Oxidase. Co-administration with Allopurinol/Febuxostat blocks their breakdown → LETHAL BONE MARROW SUPPRESSION! MUST reduce Azathioprine/6-MP dose by 60–75%!',
        'Low-dose Aspirin antagonizes the uricosuric effect of Probenecid.'
      ]
    },
    highYieldClinicalPearl: {
      pearl: 'CRITICAL DRUG INTERACTION: Allopurinol inhibits Xanthine Oxidase, which normally degrades 6-MP and Azathioprine. If combined, reduce 6-MP/Azathioprine dose by 75% to prevent fatal pancytopenia! Screen for HLA-B*5801 before allopurinol.',
      mnemonic: 'ALLOPURINOL: Azathioprine toxicity (XO blocked), Lowers uric acid, Lethal DRESS / SJS (HLA-B*5801), Oxypurinol active metabolite, Prophylactic flare on start, Uric acid stones avoided, Not started during acute flare.',
      boardExamTriggers: ['6-Mercaptopurine / Azathioprine co-prescription lethal toxicity', 'HLA-B*5801 testing before starting allopurinol', 'Tumor Lysis Syndrome rasburicase vs allopurinol']
    }
  }
];

export const TOXICOLOGY_DATA: ToxicologyEntry[] = [
  {
    toxin: 'Acute Morphine & Opioid Poisoning',
    toxicDoseAndMechanism: 'Overdose causing profound central Mu (μ) receptor agonism in brainstem respiratory and vasomotor centers.',
    clinicalPresentation: [
      'Classic Triad: Coma / Stupor + Bradypnea (<8 breaths/min, cyanosis, hypoxia) + Miosis ("Pinpoint Pupils" / PPP).',
      'Hypotension, severe hypothermia, flaccid skeletal muscles, and non-cardiogenic pulmonary edema.'
    ],
    specificAntidoteAndManagement: [
      'Specific Antidote: NALOXONE (Narcan) 0.4 – 2.0 mg IV / IM / Intranasal, repeated every 2–3 minutes.',
      'Airway support: Artificial ventilation with supplemental O2 (do NOT use 100% pure O2 suddenly due to loss of hypoxic drive).',
      'Gastric lavage with Potassium Permanganate (1:5000) followed by Magnesium Sulfate (MgSO4) purgative.',
      'Renarcotization Vigilance: Monitor continuously as Naloxone t1/2 (30-60 min) is shorter than morphine/methadone.'
    ],
    highYieldBoardFact: 'Morphine toxicity is characterized by pinpoint pupils; however, Meperidine overdose causes MYDRIASIS and Propoxyphene/Pentazocine may cause normal pupils.'
  },
  {
    toxin: 'Paracetamol (Acetaminophen) Overdose',
    toxicDoseAndMechanism: 'Toxic dose >10 g (adults) or >150 mg/kg (children). Glucuronidation/sulfation pathways saturate → CYP2E1 generates excess toxic NAPQI, depleting Glutathione.',
    clinicalPresentation: [
      'Phase 1 (0–24h): Nausea, vomiting, diaphoresis, malaise, asymptomatic transaminitis.',
      'Phase 2 (24–72h): Right upper quadrant pain, rising AST/ALT, elevated bilirubin and PT/INR.',
      'Phase 3 (72–96h): Fulminant Hepatic Failure (jaundice, encephalopathy, asterixis, hypoglycemic coma, coagulopathy) + Acute Renal Tubular Necrosis.',
      'Phase 4 (4–14 days): Complete recovery or death from multi-organ failure.'
    ],
    specificAntidoteAndManagement: [
      'Specific Antidote: N-ACETYLCYSTEINE (NAC / Mucomyst / Acetadote) IV or oral.',
      'Mechanism of NAC: Supplies sulfhydryl (-SH) groups to replenish hepatic Glutathione and directly conjugates NAPQI.',
      'Oral Methionine is an alternative if given within 6–8 hours.',
      'Plot serum APAP levels on the Rumack-Matthew Nomogram at 4 hours post-ingestion to guide IV NAC therapy.'
    ],
    highYieldBoardFact: 'NAC is virtually 100% hepatoprotective if administered within 8 hours of acute overdose, but should still be given even with delayed presentation.'
  },
  {
    toxin: 'Salicylate (Aspirin) Poisoning & Salicylism',
    toxicDoseAndMechanism: 'Toxic dose >200 mg/kg. Uncouples mitochondrial oxidative phosphorylation, stimulates medullary respiratory center, and inhibits Krebs cycle enzymes.',
    clinicalPresentation: [
      'Earliest Sign: Tinnitus (ringing in ears), vertigo, hyperventilation, and nausea/vomiting.',
      'Mixed Acid-Base Disturbance: Medullary stimulation → Respiratory Alkalosis (low PaCO2), followed by accumulation of lactic/pyruvic acid → High Anion Gap Metabolic Acidosis.',
      'Severe Toxicity: Hyperpyrexia (uncoupled oxidative phosphorylation), dehydration, hypoglycemia, agitation, seizures, and non-cardiogenic pulmonary edema.'
    ],
    specificAntidoteAndManagement: [
      'No specific chemical antidote; management is based on toxicokinetics.',
      'Urine Alkalinization: IV Sodium Bicarbonate (NaHCO3) + D5W to keep urine pH ≥ 7.5 (ionizes salicylate to Salicylate-, trapping it in tubular lumen to prevent reabsorption).',
      'Gastric decontamination: Activated charcoal within 2 hours of ingestion.',
      'Hemodialysis: Indicated for refractory acidosis, renal failure, seizures, or serum level >100 mg/dL.'
    ],
    highYieldBoardFact: 'Salicylate toxicity causes an initial Respiratory Alkalosis followed by High Anion Gap Metabolic Acidosis. Alkalinizing urine traps ions and accelerates elimination tenfold.'
  },
  {
    toxin: 'Acute Methotrexate Toxicity',
    toxicDoseAndMechanism: 'Accidental daily dosing instead of weekly dosing, or reduced renal clearance due to NSAIDs/TMP-SMX co-administration → profound DHFR inhibition.',
    clinicalPresentation: [
      'Severe stomatitis / painful oral mucositis, bloody diarrhea, and sloughing of gastrointestinal epithelium.',
      'Pancytopenia (life-threatening neutropenic sepsis, severe thrombocytopenia and bleeding).',
      'Acute crystalline nephropathy and acute tubular necrosis.'
    ],
    specificAntidoteAndManagement: [
      'Specific Antidote: LEUCOVORIN (Folinic Acid / 5-formyl-THF) administered immediately IV.',
      'Leucovorin bypasses Dihydrofolate Reductase (DHFR) to restore active tetrahydrofolate pools.',
      'Glucarpidase (Voraxaze / carboxypeptidase G2): Recombinant enzyme that cleaves extracellular methotrexate into inactive DAMPA in severe renal failure.',
      'Aggressive IV hydration and urinary alkalinization with Sodium Bicarbonate to prevent MTX crystal deposition in renal tubules.'
    ],
    highYieldBoardFact: 'Leucovorin rescues healthy cells by providing reduced folate that does not require DHFR. Daily dosing of MTX for RA is a catastrophic board error (MTX is strictly WEEKLY).'
  },
  {
    toxin: 'Allopurinol & 6-Mercaptopurine / Azathioprine Interaction',
    toxicDoseAndMechanism: 'Pharmacokinetic drug-drug interaction: Allopurinol inhibits Xanthine Oxidase, which is the primary metabolic inactivation enzyme for 6-MP and Azathioprine.',
    clinicalPresentation: [
      'Rapid onset of profound, life-threatening Bone Marrow Aplasia (severe neutropenia, agranulocytosis, thrombocytopenia).',
      'Overwhelming opportunistic infections, febrile neutropenia, and severe internal hemorrhage.'
    ],
    specificAntidoteAndManagement: [
      'Prevention: MANDATORY 60% to 75% DOSE REDUCTION of 6-Mercaptopurine or Azathioprine whenever Allopurinol is introduced.',
      'Immediate discontinuation of both agents.',
      'Supportive treatment with Granulocyte Colony-Stimulating Factor (G-CSF / Filgrastim) and broad-spectrum IV antibiotics.'
    ],
    highYieldBoardFact: 'A classic USMLE/Board question: A patient with leukemia or gout on Azathioprine is started on Allopurinol; failure to reduce the Azathioprine dose leads to fatal pancytopenia.'
  }
];

export const RECEPTOR_PATHWAYS: ReceptorPathway[] = [
  {
    id: 'mu-opioid',
    name: 'Mu (μ) Opioid Receptor Signaling',
    receptorType: 'G-Protein Coupled Receptor (Gi / Go coupled)',
    signalingCascade: 'Agonist binding → Gαi dissociation → Inhibition of Adenylyl Cyclase (↓ cAMP) + Gβγ subunit activation → (1) Voltage-gated N-type and P/Q-type Ca2+ channel inhibition on presynaptic terminals, (2) Inwardly rectifying K+ channel (GIRK) opening on postsynaptic neurons.',
    cellularEffects: [
      'Presynaptic: Blocks calcium influx → prevents fusion of synaptic vesicles and release of Substance P, CGRP, and Glutamate.',
      'Postsynaptic: Potassium efflux drives resting membrane potential more negative (hyperpolarization) → resistance to excitatory depolarizations.',
      'Supraspinal: Disinhibits descending GABAergic interneurons in Periaqueductal Gray (PAG) → activates descending 5-HT and NE pain-inhibitory pathways.'
    ],
    clinicalSignificance: 'Mediates profound supraspinal and spinal analgesia, respiratory depression, euphoria, dependence, miosis, and delayed intestinal transit.'
  },
  {
    id: 'cox-cascade',
    name: 'Cyclooxygenase (COX-1 vs COX-2 vs COX-3) Arachidonic Acid Cascade',
    receptorType: 'Microsomal Heme-containing Enzymes (Membrane-bound)',
    signalingCascade: 'Membrane Phospholipids → [Phospholipase A2] → Arachidonic Acid → [Cyclooxygenase activity] → PGG2 → [Peroxidase activity] → PGH2 → Specific synthases produce PGE2, PGD2, PGF2α, PGI2 (Prostacyclin), and TXA2 (Thromboxane).',
    cellularEffects: [
      'COX-1 (Constitutive): Platelets (TXA2 = vasoconstriction & platelet aggregation), Gastric mucosa (PGE2/PGI2 = inhibits HCl secretion, stimulates mucus & HCO3- barrier), Kidneys (PGE2/PGI2 = vasodilation of afferent arteriole, maintaining GFR).',
      'COX-2 (Inducible by IL-1, TNF-α): Vascular Endothelium (PGI2 = vasodilation & platelet inhibition), Synovial inflammatory cells (PGE2 = nociceptor sensitization, capillary leakage & hyperalgesia), Hypothalamus (PGE2 = pyretic setpoint shift).',
      'COX-3 (Central Variant): Hypothalamic & thalamic PG synthesis in the CNS; sensitive to acetaminophen.'
    ],
    clinicalSignificance: 'COX-1 inhibition causes gastric ulcers and bleeding; selective COX-2 inhibition decreases GI risk but spares platelet TXA2 while inhibiting endothelial PGI2, increasing thrombosis risk.'
  },
  {
    id: 'purine-gout',
    name: 'Uric Acid Biosynthesis & Renal Transport (URAT1)',
    receptorType: 'Enzymatic (Xanthine Oxidase) & Apical Tubular Transporter (URAT1 / SLC22A12)',
    signalingCascade: 'Purines (Adenine, Guanine) → Hypoxanthine → [Xanthine Oxidase] → Xanthine → [Xanthine Oxidase] → Uric Acid (pKa 5.4). Filtered at glomerulus → 90% reabsorbed via URAT1 / GLUT9 anion exchangers in PCT.',
    cellularEffects: [
      'Xanthine Oxidase Inhibitors (Allopurinol, Febuxostat): Block both oxidation steps, shifting purine pool to more water-soluble hypoxanthine/xanthine.',
      'URAT1 Inhibitors (Probenecid): Block uric acid reabsorption, promoting uricosuria.',
      'MSU Crystals in Synovium: Phagocytosed by macrophages → triggers NLRP3 inflammasome → activates Caspase-1 → cleaves Pro-IL-1β to active IL-1β → massive neutrophil influx.'
    ],
    clinicalSignificance: 'Allopurinol blocks generation; Probenecid blocks renal reabsorption; Colchicine arrests neutrophil tubulin to shut down crystal-induced inflammation.'
  }
];
