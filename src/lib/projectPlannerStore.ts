import { create } from 'zustand';
import type { PlannerState, ProjectProfile, GeneratedPlan, ArchitectMatch } from './types/planner';

export const usePlannerStore = create<PlannerState>((set) => ({
  // Flow
  currentStep: 0,
  isGenerating: false,

  // Data
  profile: {},
  plan: null,
  architects: [],

  // Actions
  setStep: (step: number) => set({ currentStep: step }),
  nextStep: () => set((state) => ({ currentStep: Math.min(state.currentStep + 1, 3) })),
  prevStep: () => set((state) => ({ currentStep: Math.max(state.currentStep - 1, 0) })),

  updateProfile: (partial: Partial<ProjectProfile>) =>
    set((state) => ({ profile: { ...state.profile, ...partial } })),

  setPlan: (plan: GeneratedPlan) => set({ plan }),
  setArchitects: (architects: ArchitectMatch[]) => set({ architects }),
  setIsGenerating: (v: boolean) => set({ isGenerating: v }),

  reset: () =>
    set({
      currentStep: 0,
      isGenerating: false,
      profile: {},
      plan: null,
      architects: [],
    }),
}));
