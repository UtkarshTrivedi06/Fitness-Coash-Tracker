
'use client';
import { SelectableCard } from './selectable-card';
import { QuizStep } from './quiz-step';
import type { FormData } from './onboarding-flow';
import { Dumbbell, Zap, HeartPulse, ShieldCheck } from 'lucide-react';

type GoalsStepProps = {
  formData: FormData;
  updateFormData: (field: Partial<FormData>) => void;
};

const goals = [
  { value: 'Gain Muscle', label: 'Gain Muscle', icon: <Dumbbell className="size-8" /> },
  { value: 'Lose Weight', label: 'Lose Weight', icon: <Zap className="size-8" /> },
  { value: 'Improve Stamina', label: 'Improve Stamina', icon: <HeartPulse className="size-8" /> },
  { value: 'General Fitness & Mobility', label: 'General Fitness', icon: <ShieldCheck className="size-8" /> },
];

export function GoalsStep({ formData, updateFormData }: GoalsStepProps) {
  return (
    <QuizStep
      title="What's your primary goal?"
      description="This helps us focus your plan on what matters most to you."
    >
      <div className="grid grid-cols-2 gap-4 w-full max-w-lg">
        {goals.map((item) => (
          <SelectableCard
            key={item.value}
            value={item.value}
            selectedValue={formData.fitnessGoal}
            onClick={(value) => updateFormData({ fitnessGoal: value })}
            className="min-h-[120px]"
          >
            {item.icon}
            <span className="font-semibold text-lg text-center">{item.label}</span>
          </SelectableCard>
        ))}
      </div>
    </QuizStep>
  );
}
