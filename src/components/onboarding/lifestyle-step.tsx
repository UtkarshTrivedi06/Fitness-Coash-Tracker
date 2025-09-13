'use client';

import { Label } from '@/components/ui/label';
import { QuizStep } from './quiz-step';
import type { FormData } from './onboarding-flow';
import { Slider } from '@/components/ui/slider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

type LifestyleStepProps = {
  formData: FormData;
  updateFormData: (field: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
};

const stressLevels = ['low', 'medium', 'high'];
const boredomTolerances = ['low', 'medium', 'high'];


export function LifestyleStep({ formData, updateFormData, onNext, onBack }: LifestyleStepProps) {
  return (
    <QuizStep
      title="Your Lifestyle"
      description="These factors help us fine-tune your plan for better results."
      onNext={onNext}
      onBack={onBack}
      isFirstStep={false}
      isLastStep={false}
      onSubmit={() => {}}
    >
      <div className="w-full max-w-sm space-y-8 text-left">
        <div className="space-y-4">
          <Label>On average, how many hours do you sleep?</Label>
          <div className="flex items-center gap-4">
            <Slider
              value={[formData.sleepHours]}
              onValueChange={(value) => updateFormData({ sleepHours: value[0] })}
              max={12}
              step={1}
            />
            <span className="font-bold text-lg w-12 text-center">{formData.sleepHours}h</span>
          </div>
        </div>
        
        <div className="space-y-3">
          <Label>How would you rate your stress levels?</Label>
          <RadioGroup 
            defaultValue={formData.stressLevels} 
            onValueChange={(value) => updateFormData({ stressLevels: value })}
            className="flex justify-between"
          >
            {stressLevels.map(level => (
              <div key={level} className="flex items-center space-x-2">
                <RadioGroupItem value={level} id={`stress-${level}`} />
                <Label htmlFor={`stress-${level}`} className="capitalize">{level}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-3">
          <Label>How's your boredom tolerance?</Label>
          <RadioGroup 
            defaultValue={formData.boredomTolerance}
            onValueChange={(value) => updateFormData({ boredomTolerance: value })}
            className="flex justify-between"
          >
            {boredomTolerances.map(level => (
              <div key={level} className="flex items-center space-x-2">
                <RadioGroupItem value={level} id={`boredom-${level}`} />
                <Label htmlFor={`boredom-${level}`} className="capitalize">{level}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      </div>
    </QuizStep>
  );
}
