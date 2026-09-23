'use client';

import React from 'react';
import { usePlannerStore } from '@/lib/projectPlannerStore';
import ProgressBar from './ProgressBar';
import StepGoalSelection from './StepGoalSelection';
import StepProjectDetails from './StepProjectDetails';
import StepProjectPlan from './StepProjectPlan';
import StepRecommendations from './StepRecommendations';

export default function PlannerWizard() {
  const { currentStep } = usePlannerStore();

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <StepGoalSelection />;
      case 1:
        return <StepProjectDetails />;
      case 2:
        return <StepProjectPlan />;
      case 3:
        return <StepRecommendations />;
      default:
        return <StepGoalSelection />;
    }
  };

  return (
    <div className="min-h-screen bg-background pt-8 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ProgressBar currentStep={currentStep} />
        <div className="mt-6">
          {renderStep()}
        </div>
      </div>
    </div>
  );
}
