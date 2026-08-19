export interface DrugEntry {
  id: string;
  drugClass: string;
  subclass: string;
  category: 'opioids' | 'nsaids' | 'dmards' | 'gout';
  representativeAgents: {
    generic: string;
    brand?: string;
    route?: string;
    prototypical?: boolean;
  }[];
  mechanismOfAction: {
    receptorLevel: string;
    cellularEffect: string[];
  };
  primaryIndications: {
    firstLine: string[];
    secondaryOrOffLabel: string[];
  };
  keyAdverseEffects: {
    common: string[];
    blackBoxOrSevere: string[];
    toxicities: string[];
  };
  contraindicationsAndInteractions: {
    contraindications: string[];
    drugInteractions: string[];
  };
  highYieldClinicalPearl: {
    pearl: string;
    mnemonic?: string;
    boardExamTriggers: string[];
  };
}

export interface ToxicologyEntry {
  toxin: string;
  toxicDoseAndMechanism: string;
  clinicalPresentation: string[];
  specificAntidoteAndManagement: string[];
  highYieldBoardFact: string;
}

export interface ReceptorPathway {
  id: string;
  name: string;
  receptorType: string;
  signalingCascade: string;
  cellularEffects: string[];
  clinicalSignificance: string;
}
