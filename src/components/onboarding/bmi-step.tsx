'use client';

import { QuizStep } from './quiz-step';
import type { FormData } from './onboarding-flow';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type BmiStepProps = {
  formData: FormData;
  onNext: () => void;
  onBack: () => void;
};

export function BmiStep({ formData, onNext, onBack }: BmiStepProps) {
  const { height, weight } = formData;
  const heightInMeters = height / 100;
  const bmi =
    heightInMeters > 0 ? (weight / (heightInMeters * heightInMeters)).toFixed(1) : 'N/A';

  const getBmiInfo = (bmiValue: number) => {
    if (bmiValue < 18.5) {
      return {
        category: 'Underweight',
        message: 'Your BMI suggests you are in the underweight category. A balanced diet and strength training can help you build healthy mass.',
        className: 'text-blue-500',
      };
    } else if (bmiValue >= 18.5 && bmiValue < 25) {
      return {
        category: 'Healthy Weight',
        message: 'Great! Your BMI is in the healthy weight range. Let\'s keep up the good work with a balanced fitness plan.',
        className: 'text-green-500',
      };
    } else if (bmiValue >= 25 && bmiValue < 30) {
      return {
        category: 'Overweight',
        message: 'Your BMI is in the overweight range. A combination of cardio and strength training will be effective.',
        className: 'text-yellow-500',
      };
    } else {
      return {
        category: 'Obesity',
        message: 'Your BMI falls into the obesity category. We\'ll focus on creating a sustainable and effective plan for you.',
        className: 'text-red-500',
      };
    }
  };

  const bmiValue = parseFloat(bmi as string);
  const bmiInfo = !isNaN(bmiValue) ? getBmiInfo(bmiValue) : null;

  return (
    <QuizStep
      title="Your BMI Result"
      description="Body Mass Index (BMI) is a measure of body fat based on height and weight."
      onNext={onNext}
      onBack={onBack}
      isFirstStep={false}
      isLastStep={false}
      onSubmit={() => {}}
    >
      <div className="w-full max-w-md text-center">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg text-muted-foreground">Your BMI is</CardTitle>
          </CardHeader>
          <CardContent>
            <p className={cn("text-7xl font-bold", bmiInfo?.className)}>{bmi}</p>
            {bmiInfo && (
                <>
                    <p className={cn("text-2xl font-semibold mt-4", bmiInfo.className)}>{bmiInfo.category}</p>
                    <p className="text-muted-foreground mt-2">{bmiInfo.message}</p>
                </>
            )}
          </CardContent>
        </Card>
      </div>
    </QuizStep>
  );
}
