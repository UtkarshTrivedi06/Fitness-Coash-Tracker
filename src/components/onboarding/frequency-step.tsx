'use client';
import { SelectableCard } from './selectable-card';
import { QuizStep } from './quiz-step';
import type { FormData } from './onboarding-flow';

type FrequencyStepProps = {
  formData: FormData;
  updateFormData: (field: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
};

const frequencies = [
  { value: 'not active', label: 'Not Active' },
  { value: '1-2 times a week', label: '1-2 / week' },
  { value: '3-4 times a week', label: '3-4 / week' },
  { value: '5+ times a week', label: '5+ / week' },
];

export function FrequencyStep({ formData, updateFormData, onNext, onBack }: FrequencyStepProps) {
  return (
    <QuizStep
      title="How often do you work out?"
      description="Honesty is key to building a plan that works for you."
      onNext={onNext}
      onBack={onBack}
      isFirstStep={false}
      isLastStep={false}
      onSubmit={() => {}}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
        {frequencies.map((freq) => (
          <SelectableCard
            key={freq.value}
            value={freq.value}
            selectedValue={formData.workoutFrequency}
            onClick={(value) => updateFormData({ workoutFrequency: value })}
            className="min-h-[100px]"
          >
            <span className="font-bold text-xl text-center">{freq.label}</span>
          </SelectableCard>
        ))}
      </div>
    </QuizStep>
  );
}
