'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { QuizStep } from './quiz-step';
import type { FormData } from './onboarding-flow';

type ProfileStepProps = {
  formData: FormData;
  updateFormData: (field: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
};

export function ProfileStep({ formData, updateFormData, onNext, onBack }: ProfileStepProps) {
  return (
    <QuizStep
      title="Your Stats"
      description="Let's get some basic information to tailor your plan."
      onNext={onNext}
      onBack={onBack}
      isFirstStep={false}
      isLastStep={false}
      onSubmit={() => {}}
    >
      <div className="w-full max-w-sm space-y-6 text-left">
        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="age">Age</Label>
          <Input 
            type="number" 
            id="age" 
            placeholder="e.g. 30" 
            value={formData.age}
            onChange={(e) => updateFormData({ age: parseInt(e.target.value) || 0 })}
            className="text-center text-lg"
          />
        </div>
        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="height">Height (cm)</Label>
          <Input 
            type="number" 
            id="height" 
            placeholder="e.g. 180"
            value={formData.height}
            onChange={(e) => updateFormData({ height: parseInt(e.target.value) || 0 })}
            className="text-center text-lg"
          />
        </div>
        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="weight">Weight (kg)</Label>
          <Input 
            type="number" 
            id="weight" 
            placeholder="e.g. 75"
            value={formData.weight}
            onChange={(e) => updateFormData({ weight: parseInt(e.target.value) || 0 })}
            className="text-center text-lg"
          />
        </div>
      </div>
    </QuizStep>
  );
}
