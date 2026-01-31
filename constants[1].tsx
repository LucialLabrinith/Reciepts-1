
import { 
  Candidate, 
  PoliticalParty, 
  UIGlobalTokens,
  NewsDispatch,
  PromiseLedger
} from './types';

export const UI_TOKENS: UIGlobalTokens = {
  COLORS: {
    BACKGROUND: '#020617',
    SURFACE: 'rgba(255, 255, 255, 0.03)',
    ACCENT_PRIMARY: '#3b82f6',
    ACCENT_SECONDARY: '#8b5cf6',
    SUCCESS: '#10b981',
    WARNING: '#f59e0b',
    CRITICAL: '#ef4444',
    BORDER_LIGHT: 'rgba(255, 255, 255, 0.08)',
    CHART_GRADIENT: ['#3b82f6', '#2dd4bf']
  },
  BLUR: {
    STANDARD: 'backdrop-blur-xl',
    HEAVY: 'backdrop-blur-[60px]',
  },
  ANIMATIONS: {
    SPRING_DAMPED: { type: 'spring', stiffness: 300, damping: 30 },
    SMOOTH_INOUT: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    STAGGER_FAST: 0.05,
  },
  TYPOGRAPHY: {
    SERIF: "'Playfair Display', serif",
    SANS: "'Inter', sans-serif",
    MONO: "'JetBrains Mono', monospace"
  }
};

export interface NewsDispatchExtended extends NewsDispatch {
  articleImage?: string;
  articleUrl?: string;
  publisher?: string;
}

export const NEWS_FEED: NewsDispatchExtended[] = [
  { 
    id: 'n1', 
    headline: "Mumbai Surpasses Beijing as Asia's Billionaire Capital: Hurun Research", 
    summary: "In a massive economic shift, Mumbai now hosts 92 billionaires compared to Beijing's 91. The wealth node surge is driven by manufacturing and pharmaceuticals. Forensic audit of wealth distribution indicates a 47% growth in High-Net-Worth individuals within Mumbai South electoral nodes.", 
    source: "Economic Times | Wealth Node Analysis", 
    publisher: "Economic Times",
    veracityScore: 100, 
    timestamp: "2024-03-27T12:00:00Z", 
    impact: 'HIGH',
    articleImage: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&q=80&w=800",
    articleUrl: "https://economictimes.indiatimes.com/news/india/mumbai-beats-beijing-to-become-asias-billionaire-capital-hurun-report/articleshow/108795551.cms"
  },
  { 
    id: 'n2', 
    headline: "Maharashtra Budget 2024: 'Majhi Ladli Behna' Scheme Announced", 
    summary: "The state cabinet greenlights a monthly cash transfer of ₹1,500 for eligible women. Political analysis suggests a massive fiscal expenditure node of ₹46,000 Cr. Forensic tracking identifies this as a primary voter sentiment driver ahead of Assembly Elections.", 
    source: "India Today | Political Ledger", 
    publisher: "India Today",
    veracityScore: 99, 
    timestamp: "2024-06-28T10:30:00Z", 
    impact: 'HIGH',
    articleImage: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&q=80&w=800",
    articleUrl: "https://www.indiatoday.in/india/story/maharashtra-budget-2024-ladli-behan-scheme-eknath-shinde-devendra-fadnavis-ajit-pawar-2558838-2024-06-27"
  },
  { 
    id: 'n3', 
    headline: "Dharavi Redevelopment Project: Adani Survey Initiated Under High Security", 
    summary: "The survey node for the ₹23,000-crore Dharavi project is now live. Political friction remains high as opposition nodes flag transparency deltas. Economic data predicts a complete transformation of the central Mumbai real estate ledger.", 
    source: "Hindustan Times | Real Estate Matrix", 
    publisher: "Hindustan Times",
    veracityScore: 97, 
    timestamp: "2024-03-18T08:15:00Z", 
    impact: 'HIGH',
    articleImage: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800",
    articleUrl: "https://www.hindustantimes.com/cities/mumbai-news/dharavi-redevelopment-adani-survey-to-begin-today-101710745672012.html"
  }
];

export const MOCK_PROMISES: PromiseLedger[] = [
  { id: 'p1', category: 'INFRA', description: "Coastal Road connectivity for Worli", promisedAmount: 1200000000, actualSpent: 450000000, status: 'IN_PROGRESS', fulfillmentRating: 37 },
  { id: 'p2', category: 'EDUCATION', description: "Skill Centres in Byculla Wards", promisedAmount: 50000000, actualSpent: 12000000, status: 'STALLED', fulfillmentRating: 24 },
  { id: 'p3', category: 'HEALTH', description: "Upgraded Primary Care in Malabar Hill", promisedAmount: 80000000, actualSpent: 78000000, status: 'COMPLETED', fulfillmentRating: 98 }
];

export const INDIAN_STATES = [
  "Maharashtra", "Delhi", "Karnataka", "Tamil Nadu", "Telangana", "Gujarat"
];

export const POLITICAL_PARTIES: PoliticalParty[] = [
  { id: 'SS-UBT', name: 'Shiv Sena (UBT)', color: '#ff6600', ideology: 'Regionalism', fiscal_policy: 'Welfare', hq: 'Mumbai', funding_transparency: 0.72, symbol: '🏹' },
  { id: 'BJP', name: 'Bharatiya Janata Party', color: '#f97316', ideology: 'Nationalism', fiscal_policy: 'Deregulation', hq: 'Delhi', funding_transparency: 0.85, symbol: '🪷' },
  { id: 'SS', name: 'Shiv Sena', color: '#ffcc00', ideology: 'Regionalism', fiscal_policy: 'State-Led', hq: 'Mumbai', funding_transparency: 0.68, symbol: '🏹' }
];

export const CANDIDATE_REGISTRY: Candidate[] = [
  {
    id: "CAND-2024-MS-001",
    profile: { 
      fullName: "Arvind Sawant", 
      age: 72, 
      education: "B.Sc (Mumbai University)", 
      primaryProfession: "Social Service", 
      constituency: "Mumbai South", 
      state: "Maharashtra", 
      image: "https://images.unsplash.com/photo-1552699611-e2c2a03532c1?auto=format&fit=crop&q=80&w=300&h=300", 
      party: "Shiv Sena (UBT)" 
    },
    financialForensics: { 
      declaredNetWorth: 45000000, 
      liquidAssets: 12000000, 
      liabilities: 0, 
      wealthTimeline: [{year: 2014, value: 15000000}, {year: 2019, value: 32000000}, {year: 2024, value: 45000000}], 
      assetCategories: [{ type: 'Real Estate', value: 25000000 }] 
    },
    legalStatus: { totalCases: 0, seriousCharges: 0, sectionsCharged: [], verdictSummary: "Aura is clean. No serious litigation nodes active." },
    productivity: { attendance: 98, debatesParticipated: 342, billsIntroduced: 24, mpladUtilization: 94, committeeAssignments: ['Petitions', 'Public Undertakings'] },
    sentimentIndex: { trustScore: 89, publicSentiment: "Consistent ground presence. Main character energy in Lok Sabha.", lastAnalyzed: "2024-05-24T22:00:00Z" },
    promiseLedger: [MOCK_PROMISES[0]]
  },
  {
    id: "CAND-2024-MS-002",
    profile: { 
      fullName: "Yamini Jadhav", 
      age: 56, 
      education: "Graduate", 
      primaryProfession: "Business", 
      constituency: "Mumbai South", 
      state: "Maharashtra", 
      image: "https://images.unsplash.com/photo-1610123598517-d41c7ec3ee14?auto=format&fit=crop&q=80&w=300&h=300", 
      party: "Shiv Sena" 
    },
    financialForensics: { 
      declaredNetWorth: 120000000, 
      liquidAssets: 45000000, 
      liabilities: 15000000, 
      wealthTimeline: [{year: 2019, value: 65000000}, {year: 2024, value: 120000000}], 
      assetCategories: [{ type: 'Business Holdings', value: 80000000 }] 
    },
    legalStatus: { totalCases: 2, seriousCharges: 0, sectionsCharged: ["Sec 188 IPC"], verdictSummary: "Administrative litigation from pandemic protest nodes." },
    productivity: { attendance: 78, debatesParticipated: 45, billsIntroduced: 4, mpladUtilization: 82, committeeAssignments: ['Women Welfare'] },
    sentimentIndex: { trustScore: 64, publicSentiment: "Strong regional base but low legislative participation. Needs a glow up.", lastAnalyzed: "2024-05-24T12:00:00Z" },
    promiseLedger: [MOCK_PROMISES[2]]
  },
  {
    id: "CAND-2024-MS-003",
    profile: { 
      fullName: "Rahul Narwekar", 
      age: 47, 
      education: "LLB", 
      primaryProfession: "Legal Advocate", 
      constituency: "Mumbai South", 
      state: "Maharashtra", 
      image: "https://images.unsplash.com/photo-1541577141970-eebc83ebe30e?auto=format&fit=crop&q=80&w=300&h=300", 
      party: "Bharatiya Janata Party" 
    },
    financialForensics: { 
      declaredNetWorth: 850000000, 
      liquidAssets: 210000000, 
      liabilities: 50000000, 
      wealthTimeline: [{year: 2014, value: 120000000}, {year: 2024, value: 850000000}], 
      assetCategories: [{ type: 'Law Firm Equity', value: 400000000 }] 
    },
    legalStatus: { totalCases: 1, seriousCharges: 0, sectionsCharged: [], verdictSummary: "Clearance Level: Alpha. Legal aura remains high." },
    productivity: { attendance: 92, debatesParticipated: 128, billsIntroduced: 12, mpladUtilization: 98, committeeAssignments: ['Constitutional Affairs'] },
    sentimentIndex: { trustScore: 82, publicSentiment: "High aura, legal expertise. Main character vibes in assembly nodes.", lastAnalyzed: "2024-05-24T15:00:00Z" },
    promiseLedger: [MOCK_PROMISES[1]]
  },
  {
    id: "CAND-2024-MS-004",
    profile: { 
      fullName: "Milind Deora", 
      age: 47, 
      education: "BBA (Boston University)", 
      primaryProfession: "Consultant", 
      constituency: "Mumbai South", 
      state: "Maharashtra", 
      image: "https://images.unsplash.com/photo-1639149888905-fb39731f2e6c?auto=format&fit=crop&q=80&w=300&h=300", 
      party: "Shiv Sena" 
    },
    financialForensics: { 
      declaredNetWorth: 520000000, 
      liquidAssets: 180000000, 
      liabilities: 20000000, 
      wealthTimeline: [{year: 2009, value: 140000000}, {year: 2014, value: 310000000}, {year: 2024, value: 520000000}], 
      assetCategories: [{ type: 'Investments', value: 300000000 }] 
    },
    legalStatus: { totalCases: 0, seriousCharges: 0, sectionsCharged: [], verdictSummary: "No forensic anomalies. Financial node is stable." },
    productivity: { attendance: 85, debatesParticipated: 210, billsIntroduced: 18, mpladUtilization: 88, committeeAssignments: ['External Affairs'] },
    sentimentIndex: { trustScore: 78, publicSentiment: "Global outlook, high legacy aura. Switching nodes impacted trust metrics.", lastAnalyzed: "2024-05-24T09:00:00Z" }
  }
];
