
'use client';

import { QuizStep } from './quiz-step';
import type { FormData } from './onboarding-flow';
import { SelectableCard } from './selectable-card';

type MotivationStepProps = {
  formData: FormData;
  updateFormData: (field: Partial<FormData>) => void;
};

const goals = [
  { key: 'confidenceGoal' as const, text: 'Feel more confident' },
  { key: 'stressGoal' as const, text: 'Live with less stress' },
  { key: 'bestSelfGoal' as const, text: 'Become my best self' },
];

export function MotivationStep({ formData, updateFormData }: MotivationStepProps) {

  const handleSelect = (key: 'confidenceGoal' | 'stressGoal' | 'bestSelfGoal') => {
    const currentGoals = {
        confidenceGoal: formData.confidenceGoal,
        stressGoal: formData.stressGoal,
        bestSelfGoal: formData.bestSelfGoal,
    }
    updateFormData({ ...currentGoals, [key]: !currentGoals[key] });
  };
  
  return (
    <QuizStep
      title="What are your goals?"
      description="Select all that apply. This helps us personalize your journey."
    >
      <div className="w-full max-w-md space-y-4">
        {goals.map((goal) => (
          <SelectableCard
            key={goal.key}
            value={goal.key}
            selectedValue={formData[goal.key] ? goal.key : ''}
            onClick={() => handleSelect(goal.key)}
            className="min-h-[60px] flex-row justify-start"
          >
            <span className="text-lg">{goal.text}</span>
          </SelectableCard>
        ))}
      </div>
    </QuizStep>
  );
}
