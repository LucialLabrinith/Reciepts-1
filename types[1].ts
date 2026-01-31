
/**
 * VOXPOPULI SOVEREIGN TYPES v5.5
 * Expanded for Authenticity Tracking and Signal Feeds.
 */

export type Percentage = number;
export type CurrencyINR = number;
export type ISOString = string;

export interface PromiseLedger {
  id: string;
  category: 'INFRA' | 'WELFARE' | 'EDUCATION' | 'HEALTH';
  description: string;
  promisedAmount: CurrencyINR;
  actualSpent: CurrencyINR;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'STALLED';
  fulfillmentRating: Percentage;
}

export interface NewsDispatch {
  id: string;
  timestamp: ISOString;
  headline: string;
  summary: string;
  source: string;
  veracityScore: Percentage;
  impact: 'LOW' | 'MEDIUM' | 'HIGH';
}

// Existing types preserved...
export interface UIGlobalTokens {
  COLORS: {
    BACKGROUND: string;
    SURFACE: string;
    ACCENT_PRIMARY: string;
    ACCENT_SECONDARY: string;
    SUCCESS: string;
    WARNING: string;
    CRITICAL: string;
    BORDER_LIGHT: string;
    CHART_GRADIENT: string[];
  };
  BLUR: {
    STANDARD: string;
    HEAVY: string;
  };
  ANIMATIONS: {
    SPRING_DAMPED: object;
    SMOOTH_INOUT: object;
    STAGGER_FAST: number;
  };
  TYPOGRAPHY: {
    SERIF: string;
    SANS: string;
    MONO: string;
  };
}

export interface Candidate {
  id: string;
  profile: {
    fullName: string;
    age: number;
    education: string;
    primaryProfession: string;
    constituency: string;
    state: string;
    image: string;
    party?: string;
  };
  financialForensics: {
    declaredNetWorth: CurrencyINR;
    liquidAssets: CurrencyINR;
    liabilities: CurrencyINR;
    wealthTimeline: any[];
    assetCategories: any[];
  };
  legalStatus: {
    totalCases: number;
    seriousCharges: number;
    sectionsCharged: string[];
    verdictSummary: string;
  };
  productivity: {
    attendance: Percentage;
    debatesParticipated: number;
    billsIntroduced: number;
    mpladUtilization: Percentage;
    committeeAssignments: string[];
  };
  sentimentIndex: {
    trustScore: number;
    publicSentiment: string;
    lastAnalyzed: ISOString;
  };
  // New forensic extension
  promiseLedger?: PromiseLedger[];
}

export interface PoliticalParty {
  id: string;
  name: string;
  color: string;
  ideology: string;
  fiscal_policy: string;
  hq: string;
  funding_transparency: number;
  symbol: string;
}
