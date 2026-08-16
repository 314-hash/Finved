export type GrowthTier = 'Exceptional' | 'Strong' | 'Growing' | 'Watch' | 'Weak' | 'Declining';

export interface GrowthScoreBreakdown {
  revenueMomentum: number;   // 20%
  fundingMomentum: number;   // 15%
  hiringMomentum: number;    // 15%
  productMomentum: number;   // 10%
  marketMomentum: number;    // 15%
  investorMomentum: number;  // 10%
  developerActivity: number; // 10%
  riskAdjustment: number;    // 5% (lower risk = higher score)
}

export interface MilestoneTimelineItem {
  date: string;
  title: string;
  category: 'Funding' | 'Hiring' | 'Expansion' | 'Partnership' | 'Product' | 'Token' | 'Governance';
  description: string;
  impactScore: number;
}

export interface Company {
  id: string;
  name: string;
  slug: string;
  logo: string;
  tagline: string;
  description: string;
  sector: string;
  subSector: string;
  location: string;
  foundedYear: number;
  employees: number;
  hiringGrowth90d: number;
  fundingTotal: string;
  lastRound: string;
  lastRoundAmount: string;
  lastRoundDate: string;
  valuation: string;
  investors: string[];
  growthScore: number;
  momentum90d: number;
  tier: GrowthTier;
  growthBreakdown: GrowthScoreBreakdown;
  timeline: MilestoneTimelineItem[];
  githubStars?: number;
  githubCommitVelocity?: number;
  websiteUrl: string;
  growthSignalSummary: string;
  riskScore: number;
  riskFactors: string[];
  metricsHistory: {
    month: string;
    growthScore: number;
    headcount: number;
    developerActivity: number;
  }[];
  verifiedProofHash: string;
  openbbTicker?: string;
  xnewsSentimentScore?: number; // -1.0 to +1.0
}

export interface IndustrySector {
  id: string;
  name: string;
  momentumScore: number;
  growthYoY: number;
  companyCount: number;
  totalFunding: string;
  topCompanies: string[];
  trendingKeywords: string[];
  description: string;
}

// OpenBB Financial Terminal Interfaces
export interface OpenBBAsset {
  symbol: string;
  name: string;
  category: 'Equity' | 'Crypto' | 'FX' | 'FixedIncome' | 'Macro';
  price: number;
  change24h: number;
  changePct: number;
  volume: string;
  marketCap?: string;
  peRatio?: number;
  psRatio?: number;
  evToEbitda?: number;
  freeCashFlowYield?: string;
  sparkline: number[];
}

export interface OpenBBMacroIndicator {
  name: string;
  code: string;
  value: string;
  change: string;
  frequency: string;
  lastUpdated: string;
  impact: 'High' | 'Medium' | 'Low';
}

// xnews Bloomberg-Style News Feed Interfaces
export interface XNewsStory {
  id: string;
  headline: string;
  summary: string;
  source: string;
  timestamp: string;
  category: 'Corporate' | 'Macro' | 'Crypto' | 'Tech' | 'Policy' | 'Earnings';
  urgency: 'FLASH' | 'BREAKING' | 'ANALYSIS' | 'REGULAR';
  sentimentScore: number; // -1.0 to +1.0
  sentimentLabel: 'Bullish' | 'Bearish' | 'Neutral';
  relatedTickers: string[];
  relatedCompanies: string[];
  impactScore: number; // 0 - 100
  url: string;
}

export interface OpportunityAlertRule {
  id: string;
  title: string;
  minGrowthScore: number;
  minHiringGrowth: number;
  maxFunding?: number;
  targetSectors: string[];
  isActive: boolean;
  triggersCount: number;
  createdAt: string;
}

export interface LiveSignalAlert {
  id: string;
  companyId: string;
  companyName: string;
  companyLogo: string;
  type: 'Funding' | 'Hiring' | 'ScoreJump' | 'Market' | 'Risk' | 'Blockchain' | 'NewsFlash';
  title: string;
  description: string;
  growthScore: number;
  timestamp: string;
  severity: 'high' | 'medium' | 'low';
}

export interface ProvenanceSnapshot {
  id: string;
  datasetId: string;
  companyId: string;
  companyName: string;
  snapshotHash: string;
  modelEngine: string;
  timestamp: string;
  blockNumber: number;
  txHash: string;
  verifierStatus: 'Verified' | 'Pending' | 'Flagged';
  evidenceCount: number;
  sourcesCount: number;
  dataSummary: string;
}

export interface ResearcherProfile {
  id: string;
  handle: string;
  name: string;
  avatar: string;
  reportsCount: number;
  verifiedCount: number;
  accuracyRate: number;
  reputationPoints: number;
  trackedCompanies: number;
  topSectors: string[];
  bio: string;
  isVerified: boolean;
}

export interface MarketplaceReport {
  id: string;
  title: string;
  author: ResearcherProfile;
  companyName: string;
  sector: string;
  priceUsd: number;
  downloadsCount: number;
  rating: number;
  summary: string;
  proofHash: string;
  createdAt: string;
}
