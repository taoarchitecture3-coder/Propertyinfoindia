import type { Metadata } from 'next';
import PlannerWizard from '@/components/planner/PlannerWizard';

export const metadata: Metadata = {
  title: 'Start Your Project | PropertyInfoIndia',
  description:
    'Get a personalised property plan in 2 minutes. Whether you want to build, buy, verify, or renovate — we create a step-by-step action plan with accurate cost estimates for your city.',
  openGraph: {
    title: 'Start Your Project | PropertyInfoIndia',
    description:
      'Plan your property project with confidence. Accurate cost estimates, next-step guidance, and architect recommendations — tailored to your city and budget.',
  },
};

export default function StartPage() {
  return <PlannerWizard />;
}
