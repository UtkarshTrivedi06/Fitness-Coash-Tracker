'use client';
import { SelectableCard } from './selectable-card';
import { QuizStep } from './quiz-step';
import type { FormData } from './onboarding-flow';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type GenderStepProps = {
  formData: FormData;
  updateFormData: (field: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
};

export function GenderStep({ formData, updateFormData, onNext, onBack }: GenderStepProps) {
  const maleAvatar = PlaceHolderImages.find(img => img.id === 'male-avatar');
  const femaleAvatar = PlaceHolderImages.find(img => img.id === 'female-avatar');

  return (
    <QuizStep
      title="Tell us about you"
      description="This helps us create a plan that's right for your body."
      onNext={onNext}
      onBack={onBack}
      isFirstStep={false}
      isLastStep={false}
      onSubmit={() => {}}
    >
      <div className="w-full max-w-md">
        <div className="grid grid-cols-1 gap-4">
          <SelectableCard
            value="male"
            selectedValue={formData.gender}
            onClick={(value) => updateFormData({ gender: value as 'male' | 'female' | 'other' })}
            className="p-0"
            contentClassName="flex-row justify-between items-center p-4"
          >
            <span className="font-semibold text-lg">Male</span>
            {maleAvatar && (
               <Image
                  src={maleAvatar.imageUrl}
                  alt="Male avatar"
                  width={100}
                  height={150}
                  className="rounded-lg object-cover aspect-[2/3]"
                  data-ai-hint={maleAvatar.imageHint}
              />
            )}
          </SelectableCard>
          <SelectableCard
            value="female"
            selectedValue={formData.gender}
            onClick={(value) => updateFormData({ gender: value as 'male' | 'female' | 'other' })}
            className="p-0"
            contentClassName="flex-row justify-between items-center p-4"
          >
            <span className="font-semibold text-lg">Female</span>
            {femaleAvatar && (
              <Image
                  src={femaleAvatar.imageUrl}
                  alt="Female avatar"
                  width={100}
                  height={150}
                  className="rounded-lg object-cover aspect-[2/3]"
                  data-ai-hint={femaleAvatar.imageHint}
              />
            )}
          </SelectableCard>
        </div>
        <div className="mt-4">
           <SelectableCard
            value="other"
            selectedValue={formData.gender}
            onClick={(value) => updateFormData({ gender: value as 'male' | 'female' | 'other' })}
            className="min-h-[60px] flex items-center justify-center"
          >
            <span className="font-semibold text-lg">Other</span>
          </SelectableCard>
        </div>
      </div>
    </QuizStep>
  );
}
