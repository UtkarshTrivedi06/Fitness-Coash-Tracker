'use client';
import { SelectableCard } from './selectable-card';
import { QuizStep } from './quiz-step';
import type { FormData } from './onboarding-flow';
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
          <div className="grid grid-cols-4 gap-2">
            {pushupRanges.map(range => (
              <SelectableCard
                key={range}
                value={range}
                selectedValue={formData.pushups}
                onClick={value => updateFormData({ pushups: value })}
                className="min-h-[50px] text-sm"
              >
                {range}
              </SelectableCard>
            ))}
          </div>
        </div>
        <div>
          <Label className="font-semibold text-lg mb-3 block">How many squats can you do?</Label>
           <div className="grid grid-cols-4 gap-2">
            {squatRanges.map(range => (
                <SelectableCard
                    key={range}
                    value={range}
                    selectedValue={formData.squats}
                    onClick={value => updateFormData({ squats: value })}
                    className="min-h-[50px] text-sm"
                >
                    {range}
                </SelectableCard>
            ))}
          </div>
        </div>
      </div>
    </QuizStep>
  );
}
