'use client';
import { SelectableCard } from './selectable-card';
import { QuizStep } from './quiz-step';
import type { FormData } from './onboarding-flow';
import { RadioGroup } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

type AssessmentStepProps = {
  formData: FormData;
  updateFormData: (field: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
};

const pushupRanges = ['0-5', '6-15', '16-30', '30+'];
const squatRanges = ['0-10', '11-25', '26-50', '50+'];

export function AssessmentStep({ formData, updateFormData, onNext, onBack }: AssessmentStepProps) {
  return (
    <QuizStep
      title="Quick Assessment"
      description="This gives us a baseline of your current strength."
      onNext={onNext}
      onBack={onBack}
      isFirstStep={false}
      isLastStep={false}
      onSubmit={() => {}}
    >
      <div className="w-full max-w-md space-y-8">
        <div>
          <Label className="font-semibold text-lg mb-3 block">How many pushups can you do?</Label>
          <RadioGroup 
            className="grid grid-cols-4 gap-2"
            value={formData.pushups}
            onValueChange={value => updateFormData({ pushups: value })}
          >
            {pushupRanges.map(range => (
              <Label key={range} htmlFor={`pushup-${range}`} className={cn(
                "cursor-pointer rounded-lg border-2 p-3 text-center transition-colors",
                formData.pushups === range ? "border-primary bg-primary/10" : "border-border hover:bg-accent/50"
              )}>
                <input type="radio" name="pushups" value={range} id={`pushup-${range}`} className="sr-only" />
                {range}
              </Label>
            ))}
          </RadioGroup>
        </div>
        <div>
          <Label className="font-semibold text-lg mb-3 block">How many squats can you do?</Label>
           <RadioGroup 
            className="grid grid-cols-4 gap-2"
            value={formData.squats}
            onValueChange={value => updateFormData({ squats: value })}
          >
            {squatRanges.map(range => (
              <Label key={range} htmlFor={`squat-${range}`} className={cn(
                "cursor-pointer rounded-lg border-2 p-3 text-center transition-colors",
                formData.squats === range ? "border-primary bg-primary/10" : "border-border hover:bg-accent/50"
              )}>
                <input type="radio" name="squats" value={range} id={`squat-${range}`} className="sr-only" />
                {range}
              </Label>
            ))}
          </RadioGroup>
        </div>
      </div>
    </QuizStep>
  );
}

function cn(...inputs: (string | undefined | null | false)[]): string {
    return inputs.filter(Boolean).join(' ');
}
