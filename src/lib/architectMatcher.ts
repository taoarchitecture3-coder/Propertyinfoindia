// =================================================================
// Architect Matching Engine
// Weighted scoring — no AI, just smart logic.
// =================================================================

import type { Architect, ArchitectMatch, ProjectProfile } from './types/planner';

// -----------------------------------------------------------------
// Budget string → numeric midpoint (in Lakhs)
// -----------------------------------------------------------------
function budgetToLakhs(budget: string): number {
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
// Goal → project type mapping
// -----------------------------------------------------------------
function goalToProjectType(goal: string): string {
  const map: Record<string, string> = {
    build: 'residential',
    buy: 'residential',
    verify: 'residential',
    renovate: 'renovation',
  };
  return map[goal] ?? 'residential';
}

// -----------------------------------------------------------------
// Quality → style hint
// -----------------------------------------------------------------
function qualityToStyles(quality: string): string[] {
  const map: Record<string, string[]> = {
    basic: ['budget-friendly', 'traditional', 'compact'],
    standard: ['modern', 'contemporary', 'minimalist'],
    premium: ['luxury', 'modern', 'contemporary', 'biophilic'],
  };
  return map[quality] ?? map.standard;
}

// -----------------------------------------------------------------
// Scoring Weights
// -----------------------------------------------------------------
const WEIGHTS = {
  location: 40,
  budget: 25,
  projectType: 20,
  style: 15,
};

// -----------------------------------------------------------------
// Main Matcher
// -----------------------------------------------------------------
export function matchArchitects(
  architects: Architect[],
  profile: Partial<ProjectProfile>
): ArchitectMatch[] {
  const userBudget = budgetToLakhs(profile.budget || '20-40L');
  const userCity = (profile.city || '').toLowerCase();
  const userState = (profile.state || '').toLowerCase();
  const userProjectType = goalToProjectType(profile.goal || 'build');
  const userStyleHints = qualityToStyles(profile.quality || 'standard');

  const scored: ArchitectMatch[] = architects.map((arch) => {
    let score = 0;
    const reasons: string[] = [];

    // --- Location Match (40 pts) ---
    const archCity = arch.city.toLowerCase();
    const archState = arch.state.toLowerCase();

    if (archCity === userCity) {
      score += WEIGHTS.location;
      reasons.push(`Located in ${arch.city}`);
    } else if (archState === userState) {
      score += WEIGHTS.location * 0.5;
      reasons.push(`Based in ${arch.state}`);
    }

    // --- Budget Match (25 pts) ---
    if (userBudget >= arch.budgetMin && userBudget <= arch.budgetMax) {
      score += WEIGHTS.budget;
      reasons.push(`Handles ₹${arch.budgetMin}L–₹${arch.budgetMax}L projects`);
    } else if (userBudget >= arch.budgetMin * 0.7 && userBudget <= arch.budgetMax * 1.3) {
      // Close match — partial score
      score += WEIGHTS.budget * 0.5;
      reasons.push(`Budget range is close to your range`);
    }

    // --- Project Type Match (20 pts) ---
    if (arch.projectTypes.includes(userProjectType)) {
      score += WEIGHTS.projectType;
      reasons.push(`Specialises in ${userProjectType} projects`);
    }

    // --- Style Match (15 pts) ---
    const styleOverlap = arch.styles.filter((s) =>
      userStyleHints.some((hint) => s.toLowerCase().includes(hint.toLowerCase()))
    );
    if (styleOverlap.length > 0) {
      const styleScore = Math.min(styleOverlap.length / userStyleHints.length, 1) * WEIGHTS.style;
      score += styleScore;
      reasons.push(`Style match: ${styleOverlap.join(', ')}`);
    }

    return {
      ...arch,
      matchScore: Math.round(score),
      matchReasons: reasons,
    };
  });

  // Sort by score descending, take top 3
  return scored
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3);
}
