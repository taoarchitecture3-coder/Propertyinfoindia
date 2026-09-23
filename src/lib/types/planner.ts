// =================================================================
// Project Planner Engine — Core Types
// =================================================================

/** What the user wants to do */
export type ProjectGoal = 'build' | 'buy' | 'verify' | 'renovate';

/** Construction quality tier */
export type QualityTier = 'basic' | 'standard' | 'premium';

/** Budget ranges in Indian Rupees */
export type BudgetRange = '10-20L' | '20-40L' | '40-70L' | '70L-1Cr' | '1Cr+';

/** Priority levels */
export type Priority = 'high' | 'medium' | 'low';

/** Risk severity */
export type Severity = 'critical' | 'warning' | 'info';

// -----------------------------------------------------------------
// Project Profile (User Inputs)
// -----------------------------------------------------------------
export interface ProjectProfile {
  city: string;
  state: string;
  plotSize: number;          // sq ft
  budget: BudgetRange;
  goal: ProjectGoal;
  floors: number;
  quality: QualityTier;
}

// -----------------------------------------------------------------
// Generated Plan (Engine Output)
// -----------------------------------------------------------------
export interface PlanStep {
  title: string;
  description: string;
  priority: Priority;
  timelineWeeks?: string;    // e.g. "2-4 weeks"
}

export interface PlanRisk {
  title: string;
  description: string;
  severity: Severity;
}

export interface CommonMistake {
  title: string;
  description: string;
  consequence: string;       // What goes wrong if you do this
}

export interface ConfidenceNote {
  text: string;
  source?: string;           // e.g. "Based on 50+ Pune residential projects"
}

export interface CostBreakdown {
  constructionCost: { low: number; high: number; avg: number };
  stampDuty: number;
  registrationFee: number;
  contingency: number;       // 15% buffer
  totalEstimate: { low: number; high: number; avg: number };
  perSqFt: { low: number; high: number; avg: number };
}

export interface GeneratedPlan {
  stage: string;                         // e.g. "Planning Phase"
  stageDescription: string;
  estimatedTimeline: string;             // e.g. "8-14 months"
  costBreakdown: CostBreakdown;
  nextSteps: PlanStep[];
  risks: PlanRisk[];
  commonMistakes: CommonMistake[];
  confidenceNotes: ConfidenceNote[];
  recommendedTools: string[];            // Calculator IDs to show in context
}

// -----------------------------------------------------------------
// Architect Matching
// -----------------------------------------------------------------
export interface Architect {
  id: string;
  name: string;
  firm?: string;
  city: string;
  state: string;
  budgetMin: number;         // in Lakhs
  budgetMax: number;
  projectTypes: string[];    // ['residential', 'commercial', 'renovation']
  styles: string[];          // ['modern', 'traditional', 'minimalist', 'contemporary']
  description: string;
  phone?: string;
  email?: string;
  website?: string;
  instagram?: string;
  verified: boolean;
  rating: number;
  projectsCompleted: number;
  imageUrl?: string;
}

export interface ArchitectMatch extends Architect {
  matchScore: number;        // 0-100
  matchReasons: string[];    // e.g. ["Located in Pune", "Specializes in residential"]
}

// -----------------------------------------------------------------
// Planner Store State
// -----------------------------------------------------------------
export interface PlannerState {
  // Flow
  currentStep: number;                   // 0-3
  isGenerating: boolean;

  // Data
  profile: Partial<ProjectProfile>;
  plan: GeneratedPlan | null;
  architects: ArchitectMatch[];

  // Actions
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  updateProfile: (partial: Partial<ProjectProfile>) => void;
  setPlan: (plan: GeneratedPlan) => void;
  setArchitects: (architects: ArchitectMatch[]) => void;
  setIsGenerating: (v: boolean) => void;
  reset: () => void;
}
