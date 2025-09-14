
'use client';
import { SelectableCard } from './selectable-card';
import { QuizStep } from './quiz-step';
import type { FormData } from './onboarding-flow';

type FitnessLevelStepProps = {
  formData: FormData;
  updateFormData: (field: Partial<FormData>) => void;
};

const levels = [
  { value: 'beginner', label: 'Beginner', description: "I'm new to fitness" },
  { value: 'intermediate', label: 'Intermediate', description: 'I work out sometimes' },
  { value: 'advanced', label: 'Advanced', description: 'I work out regularly' },
];

export function FitnessLevelStep({ formData, updateFormData }: FitnessLevelStepProps) {
  return (
    <QuizStep
      title="What's your fitness level?"
      description="This helps us set the right starting point for you."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-md md:max-w-2xl">
        {levels.map((level) => (
          <SelectableCard
            key={level.value}
            value={level.value}
            selectedValue={formData.fitnessLevel}
            onClick={(value) => updateFormData({ fitnessLevel: value })}
            className="min-h-[60px]"
          >
            <span className="font-bold text-lg">{level.label}</span>
            <p className="text-xs text-muted-foreground text-center">{level.description}</p>
          </SelectableCard>
        ))}
      </div>
    </QuizStep>
  );
}
