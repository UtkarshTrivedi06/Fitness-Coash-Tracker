'use client';

import { QuizStep } from './quiz-step';
import type { FormData } from './onboarding-flow';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { useState } from 'react';

type MotivationStepProps = {
  formData: FormData;
  updateFormData: (field: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
  onSubmit: () => void;
};

const questions = [
  { key: 'confidenceGoal' as const, text: 'Do you want to feel more confident?' },
  { key: 'stressGoal' as const, text: 'Do you want to live with less stress?' },
  { key: 'bestSelfGoal' as const, text: 'Are you ready to become your best self?' },
];

export function MotivationStep({ formData, updateFormData, onNext, onBack, onSubmit }: MotivationStepProps) {
  const [answered, setAnswered] = useState<Record<string, boolean>>({
    confidenceGoal: formData.confidenceGoal,
    stressGoal: formData.stressGoal,
    bestSelfGoal: formData.bestSelfGoal,
  });

  const handleSelect = (key: 'confidenceGoal' | 'stressGoal' | 'bestSelfGoal') => {
    const newValue = !answered[key];
    setAnswered(prev => ({ ...prev, [key]: newValue }));
    updateFormData({ [key]: newValue });
  };
  
  const allAnswered = questions.every(q => answered[q.key]);

  return (
    <QuizStep
      title="Let's Get Motivated!"
      description="One last thing before we build your plan."
      onNext={onNext}
      onBack={onBack}
      isFirstStep={false}
      isLastStep={true}
      onSubmit={onSubmit}
      canProceed={allAnswered}
    >
      <div className="w-full max-w-md space-y-4">
        {questions.map((q) => (
          <Button
            key={q.key}
            variant={answered[q.key] ? 'default' : 'outline'}
            className="w-full justify-between h-14 text-lg transition-all duration-300"
            onClick={() => handleSelect(q.key)}
          >
            {q.text}
            {answered[q.key] && <Check className="h-6 w-6" />}
          </Button>
        ))}
      </div>
    </QuizStep>
  );
}
