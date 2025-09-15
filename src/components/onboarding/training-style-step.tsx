
'use client';
import { SelectableCard } from './selectable-card';
import { QuizStep } from './quiz-step';
import type { FormData } from './onboarding-flow';

type TrainingStyleStepProps = {
  formData: FormData;
  updateFormData: (field: Partial<FormData>) => void;
};

const styles = [
  { value: 'Weight Training', description: 'Dumbbells, barbells, machines' },
  { value: 'Calisthenics', description: 'Bodyweight exercises' },
  { value: 'Functional Training', description: 'CrossFit, functional movements' },
  { value: 'Yoga & Flexibility', description: 'Stretching and mobility' },
  { value: 'HIIT', description: 'High-Intensity Interval Training' },
  { value: 'Sports-Specific', description: 'Conditioning for sports' },
];

export function TrainingStyleStep({ formData, updateFormData }: TrainingStyleStepProps) {
  return (
    <QuizStep
      title="What's your preferred training style?"
      description="Choose the types of exercises you enjoy the most."
    >
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-2xl">
        {styles.map((style) => (
          <SelectableCard
            key={style.value}
            value={style.value}
            selectedValue={formData.trainingStyle}
            onClick={(value) => updateFormData({ trainingStyle: value })}
            className="min-h-[80px] text-center"
          >
            <span className="font-bold text-base">{style.value}</span>
            <p className="text-xs text-muted-foreground">{style.description}</p>
          </SelectableCard>
        ))}
      </div>
    </QuizStep>
  );
}
