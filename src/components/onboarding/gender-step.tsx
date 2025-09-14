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
      <div className="grid w-full max-w-4xl grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex flex-col items-center justify-center space-y-4">
          <SelectableCard
            value="male"
            selectedValue={formData.gender}
            onClick={(value) => updateFormData({ gender: value as 'male' | 'female' | 'other' })}
            className="h-full w-full p-0"
            contentClassName="flex-col p-6"
          >
            {maleAvatar && (
               <Image
                  src={maleAvatar.imageUrl}
                  alt="Male avatar"
                  width={150}
                  height={225}
                  className="mb-4 rounded-lg object-cover aspect-[2/3]"
                  data-ai-hint={maleAvatar.imageHint}
              />
            )}
            <span className="text-xl font-semibold">Male</span>
          </SelectableCard>
        </div>
        <div className="flex flex-col items-center justify-center space-y-4">
          <SelectableCard
            value="female"
            selectedValue={formData.gender}
            onClick={(value) => updateFormData({ gender: value as 'male' | 'female' | 'other' })}
            className="h-full w-full p-0"
            contentClassName="flex-col p-6"
          >
            {femaleAvatar && (
              <Image
                  src={femaleAvatar.imageUrl}
                  alt="Female avatar"
                  width={150}
                  height={225}
                  className="mb-4 rounded-lg object-cover aspect-[2/3]"
                  data-ai-hint={femaleAvatar.imageHint}
              />
            )}
             <span className="text-xl font-semibold">Female</span>
          </SelectableCard>
        </div>
      </div>
       <div className="col-span-1 mt-4 w-full md:col-span-2">
            <SelectableCard
                value="other"
                selectedValue={formData.gender}
                onClick={(value) => updateFormData({ gender: value as 'male' | 'female' | 'other'})}
                className="min-h-[60px] flex items-center justify-center"
            >
                <span className="font-semibold text-lg">Other</span>
            </SelectableCard>
        </div>
    </QuizStep>
  );
}
