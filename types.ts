export type FeatCategory = 'population' | 'elite' | 'progress' | 'retrograde';
export type PoliticalSpectrum = 'esquerda' | 'centro-esquerda' | 'centro' | 'centro-direita' | 'direita';
export type GoalStatus = 'success' | 'partial' | 'failure';
export type EconomicLegacyType = 'positive_pop' | 'positive_elite' | 'negative' | 'neutral';
export type WealthConcentrationStance = 'concentrating' | 'distributing' | 'neutral';
export type StatePolicyType = 'statist' | 'privatist' | 'neutral';

export interface HistoricalEvent {
  description: string;
  category: FeatCategory;
}

export interface GovernmentGoal {
  title: string;
  status: GoalStatus;
  description?: string;
}

export interface WealthStats {
  millionaireCount: string;
  giniIndex?: number;
  stance: WealthConcentrationStance;
  analysis: string;
}

export interface StateIndustryStats {
  type: StatePolicyType;
  created?: string[]; // Empresas criadas/fortalecidas
  privatized?: string[]; // Empresas vendidas/concedidas
  description: string; // Contexto: "Entregou ao capital" ou "Criou soberania"
}

export interface ElectionStats {
  round: string;
  winnerPercent?: number;
  runnerUpPercent?: number;
  runnerUpName?: string;
  details?: string;
  biggestDonor?: string; // New field for campaign financing info
}

export interface President {
  name: string;
  period: string;
  party: string;
  partyInfo?: string;
  spectrum: PoliticalSpectrum;
  isDictatorship?: boolean;
  popularity?: number;
  inflationStats?: string;
  governmentGoals?: GovernmentGoal[];
  wealthStats?: WealthStats;
  stateIndustryStats?: StateIndustryStats; // New field for privatization/statism
  economicLegacyType?: EconomicLegacyType;
  ascension: string;
  vicePresident: string;
  originState: string;
  isReelected?: boolean;
  termDescription?: string;
  electionData?: ElectionStats;
  positiveFeats: HistoricalEvent[];
  negativeFeats: HistoricalEvent[];
  globalContext: string;
  economicLegacy: string;
}

export interface TimelineData {
  presidents: President[];
}

export type FetchStatus = 'idle' | 'loading' | 'success' | 'error';