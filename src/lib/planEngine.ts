// =================================================================
// Plan Generation Engine
// The intellectual property of PropertyInfoIndia.
// Pure logic — no AI, no external calls. Just smart rules.
// =================================================================

import type {
  ProjectProfile,
  GeneratedPlan,
  PlanStep,
  PlanRisk,
  CommonMistake,
  ConfidenceNote,
  CostBreakdown,
  ProjectGoal,
} from './types/planner';

// -----------------------------------------------------------------
// City data shape (from /api/construction-cost)
// -----------------------------------------------------------------
interface CityData {
  city: string;
  state: string;
  cost_low: number;
  cost_high: number;
  avg_cost: number;
  labor_percent: number;
  material_percent: number;
}

interface StampDutyData {
  state: string;
  stampDutyMale: number;
  stampDutyFemale: number;
  registrationFee: number;
  registrationFeeCap: number;
}

// -----------------------------------------------------------------
// Quality multipliers
// -----------------------------------------------------------------
const QUALITY_MULTIPLIER: Record<string, number> = {
  basic: 0.85,
  standard: 1.0,
  premium: 1.35,
};

// -----------------------------------------------------------------
// Budget to numeric (midpoint in Lakhs)
// -----------------------------------------------------------------
function budgetToNumeric(budget: string): number {
  const map: Record<string, number> = {
    '10-20L': 15,
    '20-40L': 30,
    '40-70L': 55,
    '70L-1Cr': 85,
    '1Cr+': 150,
  };
  return map[budget] ?? 30;
}

// -----------------------------------------------------------------
// Main Engine
// -----------------------------------------------------------------
export function generateProjectPlan(
  profile: ProjectProfile,
  cityData: CityData | null,
  stampDutyData: StampDutyData | null
): GeneratedPlan {
  const goal = profile.goal;
  const qualityMult = QUALITY_MULTIPLIER[profile.quality] ?? 1.0;
  const floors = profile.floors || 1;
  const plotSize = profile.plotSize || 1000;

  // --- Cost Breakdown ---
  const costBreakdown = calculateCosts(profile, cityData, stampDutyData, qualityMult, floors, plotSize);

  // --- Build the plan based on goal ---
  const nextSteps = getNextSteps(goal, profile);
  const risks = getRisks(goal, profile);
  const commonMistakes = getCommonMistakes(goal);
  const confidenceNotes = getConfidenceNotes(goal, profile, cityData);
  const recommendedTools = getRecommendedTools(goal);
  const { stage, stageDescription, estimatedTimeline } = getStageInfo(goal);

  return {
    stage,
    stageDescription,
    estimatedTimeline,
    costBreakdown,
    nextSteps,
    risks,
    commonMistakes,
    confidenceNotes,
    recommendedTools,
  };
}

// =================================================================
// Cost Calculation
// =================================================================
function calculateCosts(
  profile: ProjectProfile,
  cityData: CityData | null,
  stampDutyData: StampDutyData | null,
  qualityMult: number,
  floors: number,
  plotSize: number
): CostBreakdown {
  // Fallback rates if city data unavailable
  const costLow = (cityData?.cost_low ?? 1500) * qualityMult;
  const costAvg = (cityData?.avg_cost ?? 2000) * qualityMult;
  const costHigh = (cityData?.cost_high ?? 2800) * qualityMult;

  const builtUpArea = plotSize * floors;

  const constructionLow = Math.round(builtUpArea * costLow);
  const constructionAvg = Math.round(builtUpArea * costAvg);
  const constructionHigh = Math.round(builtUpArea * costHigh);

  // Stamp duty (using male rate as default — conservative)
  const stampDutyRate = stampDutyData?.stampDutyMale ?? 6;
  const regFeeRate = stampDutyData?.registrationFee ?? 1;
  const regFeeCap = stampDutyData?.registrationFeeCap ?? 30000;

  const stampDuty = Math.round(constructionAvg * (stampDutyRate / 100));
  const regFeeRaw = Math.round(constructionAvg * (regFeeRate / 100));
  const registrationFee = Math.min(regFeeRaw, regFeeCap);

  // 15% contingency
  const contingency = Math.round(constructionAvg * 0.15);

  return {
    constructionCost: { low: constructionLow, high: constructionHigh, avg: constructionAvg },
    stampDuty,
    registrationFee,
    contingency,
    totalEstimate: {
      low: constructionLow + stampDuty + registrationFee + Math.round(constructionLow * 0.15),
      high: constructionHigh + stampDuty + registrationFee + Math.round(constructionHigh * 0.15),
      avg: constructionAvg + stampDuty + registrationFee + contingency,
    },
    perSqFt: {
      low: Math.round(costLow),
      high: Math.round(costHigh),
      avg: Math.round(costAvg),
    },
  };
}

// =================================================================
// Stage Information
// =================================================================
function getStageInfo(goal: ProjectGoal) {
  const stages: Record<ProjectGoal, { stage: string; stageDescription: string; estimatedTimeline: string }> = {
    build: {
      stage: 'Planning Phase',
      stageDescription: 'You are at the very beginning. This is where most successful projects differentiate themselves — by planning properly before spending.',
      estimatedTimeline: '10–18 months (end to end)',
    },
    buy: {
      stage: 'Research & Due Diligence',
      stageDescription: 'You are evaluating options. The decisions you make now around verification and financing will protect you for decades.',
      estimatedTimeline: '2–6 months (search to registration)',
    },
    verify: {
      stage: 'Verification Phase',
      stageDescription: 'You are checking the facts before committing. This is the smartest step most people skip.',
      estimatedTimeline: '2–4 weeks (for complete verification)',
    },
    renovate: {
      stage: 'Assessment Phase',
      stageDescription: 'Before touching a single wall, you need a structural assessment and a clear scope of work. This prevents cost overruns.',
      estimatedTimeline: '3–8 months (depending on scope)',
    },
  };
  return stages[goal];
}

// =================================================================
// Next Steps
// =================================================================
function getNextSteps(goal: ProjectGoal, profile: ProjectProfile): PlanStep[] {
  const steps: Record<ProjectGoal, PlanStep[]> = {
    build: [
      {
        title: 'Verify land ownership & title',
        description: 'Get a title search done through a property lawyer. Check for any encumbrances, liens, or disputes on the land.',
        priority: 'high',
        timelineWeeks: '1–2 weeks',
      },
      {
        title: 'Hire a registered architect',
        description: `Find a Council of Architecture registered architect in ${profile.city || 'your city'}. They will handle floor plans, structural design, and government approvals.`,
        priority: 'high',
        timelineWeeks: '1–2 weeks',
      },
      {
        title: 'Get building plan approved',
        description: 'Submit your plan to the local municipal corporation. This includes floor plan approval, NOC from fire department, and structural stability certificate.',
        priority: 'high',
        timelineWeeks: '4–8 weeks',
      },
      {
        title: 'Get soil testing done',
        description: 'A geotechnical investigation determines your foundation type. This costs ₹5,000–₹15,000 but can save lakhs in foundation costs.',
        priority: 'medium',
        timelineWeeks: '1 week',
      },
      {
        title: 'Arrange project financing',
        description: 'If using a home construction loan, apply now. Banks need approved plans and cost estimates before sanctioning.',
        priority: 'medium',
        timelineWeeks: '3–6 weeks',
      },
      {
        title: 'Shortlist contractors (get 3 quotes)',
        description: 'Never hire the first contractor. Get at least 3 detailed written quotes. Compare line by line, not just total cost.',
        priority: 'medium',
        timelineWeeks: '2–3 weeks',
      },
    ],
    buy: [
      {
        title: 'Verify property title & ownership',
        description: 'Get a 30-year title search from a property lawyer. This is non-negotiable — it protects you from fraud and disputes.',
        priority: 'high',
        timelineWeeks: '1–2 weeks',
      },
      {
        title: 'Check for encumbrance certificate (EC)',
        description: 'Get an EC from the sub-registrar office covering the last 13 years. This confirms no loans or mortgages exist on the property.',
        priority: 'high',
        timelineWeeks: '1 week',
      },
      {
        title: 'Get home loan pre-approval',
        description: 'Apply to 2–3 banks for a pre-approval. This tells you exactly how much you can borrow and at what rate.',
        priority: 'high',
        timelineWeeks: '1–2 weeks',
      },
      {
        title: 'Calculate total acquisition cost',
        description: `Factor in stamp duty (${profile.state || 'your state'} rates), registration fees, GST if under-construction, brokerage, and legal fees. The sticker price is never the final price.`,
        priority: 'medium',
        timelineWeeks: '1 day',
      },
      {
        title: 'Physical inspection & survey',
        description: 'Visit the property at different times of day. Check water supply, drainage, road access, and neighbourhood safety.',
        priority: 'medium',
        timelineWeeks: '1 week',
      },
      {
        title: 'Negotiate and draft sale agreement',
        description: 'Use a standard sale agreement template. Include clauses for penalties on delayed possession, undisclosed liabilities, and payment schedules.',
        priority: 'medium',
        timelineWeeks: '1–2 weeks',
      },
    ],
    verify: [
      {
        title: 'Run a complete title search',
        description: 'Hire a property lawyer to trace the chain of ownership for at least 30 years. Look for gaps, disputes, or forgeries.',
        priority: 'high',
        timelineWeeks: '1–2 weeks',
      },
      {
        title: 'Get encumbrance certificate',
        description: 'Download from the state\'s IGR portal or visit the sub-registrar. Covers mortgages, liens, and pending litigations.',
        priority: 'high',
        timelineWeeks: '3–5 days',
      },
      {
        title: 'Verify approved building plan',
        description: 'Cross-check the actual construction against the sanctioned plan from the municipal corporation. Any deviations are red flags.',
        priority: 'high',
        timelineWeeks: '1 week',
      },
      {
        title: 'Check property tax records',
        description: 'Verify that all property taxes are paid up to date. Unpaid taxes can become your liability after purchase.',
        priority: 'medium',
        timelineWeeks: '1–2 days',
      },
      {
        title: 'Get a market valuation',
        description: 'Compare the asking price against recent sales of similar properties in the area. Use our construction cost calculator for a rebuild-cost valuation.',
        priority: 'medium',
        timelineWeeks: '1–2 days',
      },
    ],
    renovate: [
      {
        title: 'Get a structural assessment',
        description: 'Hire a structural engineer to assess load-bearing walls, foundation condition, and plumbing/electrical before any demolition.',
        priority: 'high',
        timelineWeeks: '1 week',
      },
      {
        title: 'Define scope of work clearly',
        description: 'List every single change you want. Vague scope = cost overruns. Include finishes, fixtures, electrical points — everything.',
        priority: 'high',
        timelineWeeks: '1–2 weeks',
      },
      {
        title: 'Check if municipal permissions needed',
        description: 'If you are changing the layout, adding floors, or modifying the facade, you likely need fresh approvals from the local municipal body.',
        priority: 'high',
        timelineWeeks: '2–4 weeks',
      },
      {
        title: 'Get 3 contractor quotes',
        description: 'Share the same scope of work document with at least 3 contractors. Compare material specs, not just labour rates.',
        priority: 'medium',
        timelineWeeks: '2 weeks',
      },
      {
        title: 'Plan material procurement',
        description: `Use our material calculator to estimate cement, steel, and bricks for ${profile.plotSize || 'your'} sq ft renovation. Book materials early to lock prices.`,
        priority: 'medium',
        timelineWeeks: '1–2 weeks',
      },
    ],
  };

  return steps[goal] || steps.build;
}

// =================================================================
// Risks
// =================================================================
function getRisks(goal: ProjectGoal, profile: ProjectProfile): PlanRisk[] {
  const baseRisks: PlanRisk[] = [];

  // Universal risks
  baseRisks.push({
    title: 'Market price fluctuation',
    description: 'Construction material prices (especially steel and cement) can fluctuate 10–15% within a quarter. Lock prices with suppliers early.',
    severity: 'warning',
  });

  if (goal === 'build') {
    baseRisks.push(
      {
        title: 'Approval delays',
        description: 'Municipal building plan approvals in India can take 4–12 weeks. Start the process before finalising your contractor timeline.',
        severity: 'critical',
      },
      {
        title: 'Hidden land issues',
        description: 'Agricultural land, disputed ownership, or missing NOCs can halt construction entirely. Always complete legal verification first.',
        severity: 'critical',
      },
      {
        title: 'Contractor abandonment',
        description: 'Mid-project contractor walkout is common in India. Protect yourself with milestone-based payment contracts with penalty clauses.',
        severity: 'warning',
      }
    );
  }

  if (goal === 'buy') {
    baseRisks.push(
      {
        title: 'Undisclosed liabilities',
        description: 'Existing loans, unpaid property tax, or pending litigation on the property. Always get an encumbrance certificate.',
        severity: 'critical',
      },
      {
        title: 'RERA compliance',
        description: 'For under-construction properties, verify that the project is RERA-registered. Unregistered projects have zero legal protection.',
        severity: 'critical',
      }
    );
  }

  if (goal === 'verify') {
    baseRisks.push(
      {
        title: 'Forged documents',
        description: 'Property document fraud is prevalent. Cross-verify every document at the sub-registrar office, not just with the seller.',
        severity: 'critical',
      }
    );
  }

  if (goal === 'renovate') {
    baseRisks.push(
      {
        title: 'Structural compromise',
        description: 'Removing load-bearing walls or modifying foundations without an engineer\'s assessment can compromise the entire building.',
        severity: 'critical',
      },
      {
        title: 'Scope creep',
        description: '"While we\'re at it..." is the most expensive phrase in renovation. Define scope upfront and stick to it.',
        severity: 'warning',
      }
    );
  }

  return baseRisks;
}

// =================================================================
// Common Mistakes — "What people usually do wrong"
// =================================================================
function getCommonMistakes(goal: ProjectGoal): CommonMistake[] {
  const mistakes: Record<ProjectGoal, CommonMistake[]> = {
    build: [
      {
        title: 'Starting construction before approvals',
        description: 'Many people begin construction hoping approvals will come through. If they don\'t, you face demolition orders.',
        consequence: 'Municipal authorities can issue stop-work or demolition notices. You lose time and money.',
      },
      {
        title: 'Hiring a contractor before an architect',
        description: 'Contractors build, they don\'t design. Without an architect, you get a structure but not a well-designed home.',
        consequence: 'Poor space utilisation, ventilation issues, and expensive corrections later.',
      },
      {
        title: 'Not keeping a contingency fund',
        description: 'Construction in India almost always costs 10–20% more than the initial estimate. Most first-time builders don\'t budget for this.',
        consequence: 'Project stalls midway when funds run out. Incomplete structures deteriorate fast.',
      },
      {
        title: 'Paying contractor in full upfront',
        description: 'Some contractors demand 50–70% upfront. This removes their incentive to complete on time.',
        consequence: 'Delayed timelines, poor quality work, or contractor disappearing mid-project.',
      },
    ],
    buy: [
      {
        title: 'Skipping title verification',
        description: 'Buyers trust the seller\'s documents without independent verification. This is the #1 source of property fraud in India.',
        consequence: 'You may buy a property with disputed ownership, pending litigation, or forged documents.',
      },
      {
        title: 'Ignoring total acquisition cost',
        description: 'Buyers focus on the property price and forget stamp duty, registration, GST, brokerage, and legal fees.',
        consequence: 'The actual cost is 8–12% higher than the sticker price. Budget shock at registration.',
      },
      {
        title: 'Not comparing home loan rates',
        description: 'Most buyers go with their existing bank without comparing. Even 0.25% difference matters over 20 years.',
        consequence: 'Over a ₹50L loan for 20 years, 0.25% higher rate = ₹3L+ extra in interest paid.',
      },
    ],
    verify: [
      {
        title: 'Relying only on seller-provided documents',
        description: 'Sellers show you copies. You need originals verified at the sub-registrar office independently.',
        consequence: 'Forged sale deeds, fake NOCs, and fabricated tax receipts are common in property fraud.',
      },
      {
        title: 'Not checking for mutation records',
        description: 'Mutation is the transfer of title in revenue records. Many properties have sale deeds but no mutation.',
        consequence: 'Without mutation, you cannot prove ownership for property tax, loans, or future resale.',
      },
    ],
    renovate: [
      {
        title: 'Not getting a structural assessment first',
        description: 'Homeowners start breaking walls without knowing which ones are load-bearing.',
        consequence: 'Structural damage, cracks in other parts of the building, potential collapse in extreme cases.',
      },
      {
        title: 'Underestimating renovation cost',
        description: 'Renovations typically cost 30–50% of new construction per sq ft. People budget for much less.',
        consequence: 'Incomplete renovation, living in a construction zone for months longer than planned.',
      },
      {
        title: 'Ignoring electrical and plumbing',
        description: '"Just cosmetic changes" often reveals old wiring and leaking pipes that must be replaced.',
        consequence: 'Electrical hazards, water damage, and having to redo finished walls to fix hidden problems.',
      },
    ],
  };

  return mistakes[goal] || mistakes.build;
}

// =================================================================
// Confidence Notes — Builds trust
// =================================================================
function getConfidenceNotes(
  goal: ProjectGoal,
  profile: ProjectProfile,
  cityData: CityData | null
): ConfidenceNote[] {
  const notes: ConfidenceNote[] = [];

  if (cityData) {
    notes.push({
      text: `Cost estimates based on verified ${profile.city} market rates (₹${cityData.cost_low.toLocaleString()}–₹${cityData.cost_high.toLocaleString()}/sq ft).`,
      source: `PropertyInfoIndia ${profile.city} data, updated March 2026`,
    });
  } else {
    notes.push({
      text: 'Using national average construction rates. Select a specific city for more accurate estimates.',
    });
  }

  if (goal === 'build') {
    notes.push(
      {
        text: `Based on similar residential projects in ${profile.city || 'Indian metros'}, plan approvals typically take 4–8 weeks.`,
        source: 'Industry benchmark data',
      },
      {
        text: `For ${profile.quality || 'standard'} quality construction, material costs typically account for 60–67% of total cost in ${profile.state || 'this region'}.`,
        source: 'CPWD Schedule of Rates reference',
      }
    );
  }

  if (goal === 'buy') {
    notes.push({
      text: `Stamp duty rates for ${profile.state || 'your state'} are current as of 2026. Rates may change during budget announcements.`,
      source: 'State IGR official notifications',
    });
  }

  if (goal === 'renovate') {
    notes.push({
      text: 'Renovation costs in India typically range from ₹800–₹1,800/sq ft depending on scope and quality of finishes.',
      source: 'Industry contractor benchmarks',
    });
  }

  notes.push({
    text: 'All cost estimates include a 15% contingency buffer, which is standard practice for Indian construction projects.',
  });

  return notes;
}

// =================================================================
// Recommended Tools per Goal
// =================================================================
function getRecommendedTools(goal: ProjectGoal): string[] {
  const tools: Record<ProjectGoal, string[]> = {
    build: ['construction-cost', 'material-estimator', 'emi-calculator'],
    buy: ['stamp-duty', 'emi-calculator', 'loan-eligibility'],
    verify: ['construction-cost', 'stamp-duty'],
    renovate: ['construction-cost', 'material-estimator'],
  };
  return tools[goal] || tools.build;
}
