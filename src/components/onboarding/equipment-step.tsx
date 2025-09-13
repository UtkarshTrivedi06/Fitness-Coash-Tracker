'use client';
import { SelectableCard } from './selectable-card';
import { QuizStep } from './quiz-step';
import type { FormData } from './onboarding-flow';
import { Home, Dumbbell, Sun } from 'lucide-react';

type EquipmentStepProps = {
  formData: FormData;
  updateFormData: (field: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
};

const equipment = [
  { value: 'home', label: 'Home', icon: <Home className="size-10" /> },
  { value: 'gym', label: 'Gym', icon: <Dumbbell className="size-10" /> },
  { value: 'outdoors', label: 'Outdoors', icon: <Sun className="size-10" /> },
];

export function EquipmentStep({ formData, updateFormData, onNext, onBack }: EquipmentStepProps) {
  return (
    <QuizStep
      title="What equipment do you have?"
      description="We'll build workouts based on what's available to you."
      onNext={onNext}
      onBack={onBack}
      isFirstStep={false}
      isLastStep={false}
      onSubmit={() => {}}
    >
      <div className="grid grid-cols-3 gap-4 w-full max-w-lg">
        {equipment.map((item) => (
          <SelectableCard
            key={item.value}
            value={item.value}
            selectedValue={formData.equipmentAccess}
            onClick={(value) => updateFormData({ equipmentAccess: value })}
             className="min-h-[120px]"
          >
            {item.icon}
            <span className="font-semibold text-lg">{item.label}</span>
          </SelectableCard>
        ))}
      </div>
    </QuizStep>
  );
}
