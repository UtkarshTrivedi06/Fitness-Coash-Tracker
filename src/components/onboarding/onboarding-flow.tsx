
'use client';

import { useState } from 'react';
import type { PersonalizedWorkoutPlanInput } from '@/ai/flows/personalized-workout-plan-generation';
import { WelcomeStep } from './welcome-step';
import { GenderStep } from './gender-step';
import { ProfileStep } from './profile-step';
import { BmiStep } from './bmi-step';
import { FitnessLevelStep } from './fitness-level-step';
import { FrequencyStep } from './frequency-step';
import { EquipmentStep } from './equipment-step';
import { LifestyleStep } from './lifestyle-step';
import { PreferencesStep } from './preferences-step';
import { AssessmentStep } from './assessment-step';
import { MotivationStep } from './motivation-step';
import { LoadingStep } from './loading-step';
import { ResultStep } from './result-step';
import { Progress } from '@/components/ui/progress';
import { Logo } from '../logo';
import { AnimatePresence, motion } from 'framer-motion';

export type FormData = PersonalizedWorkoutPlanInput;

const initialFormData: FormData = {
  age: 30,
  gender: 'male',
  height: 180,
  weight: 75,
  workoutFrequency: '2-3 times a week',
  fitnessLevel: 'beginner',
  equipmentAccess: 'home',
  sleepHours: 7,
  stressLevels: 'medium',
  boredomTolerance: 'medium',
  preferredWorkoutDays: ['Monday', 'Wednesday', 'Friday'],
  workoutsPerWeek: 3,
  preferredWorkoutDuration: '30',
  preferredLocation: 'home',
  workoutStyle: 'short intense',
  flexibilityPreference: 'adaptive plan',
  pushups: '0-5',
  squats: '0-10',
  confidenceGoal: false,
  stressGoal: false,
  bestSelfGoal: false,
};

export function OnboardingFlow() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [workoutPlan, setWorkoutPlan] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [animationDirection, setAnimationDirection] = useState(1);

  const updateFormData = (field: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...field }));
  };

  const steps = [
    { component: WelcomeStep },
    { component: GenderStep },
    { component: ProfileStep },
    { component: BmiStep },
    { component: FitnessLevelStep },
    { component: FrequencyStep },
    { component: EquipmentStep },
    { component: LifestyleStep },
    { component: PreferencesStep },
    { component: AssessmentStep },
    { component: MotivationStep },
  ];

  const handleNext = () => {
    setAnimationDirection(1);
    setStep(prev => Math.min(prev + 1, steps.length));
  };
  const handleBack = () => {
    setAnimationDirection(-1);
    setStep(prev => Math.max(prev - 1, 0));
  };
  
  const handleSubmit = async () => {
    setAnimationDirection(1);
    setStep(prev => prev + 1);
    setIsLoading(true);
    // In a real app, you would call the AI flow here.
    // For now, we'll simulate a delay and a response.
    // const result = await generatePersonalizedWorkoutPlan(formData);
    setTimeout(() => {
        const mockPlan = `
### Your Personalized Workout Plan

Here is a plan tailored to your goals and preferences.

**Workout A: Full Body Strength** (Monday, Friday)
1.  **Push-ups:** 3 sets of 6-8 reps
2.  **Bodyweight Squats:** 3 sets of 15-20 reps
3.  **Plank:** 3 sets, hold for 30-45 seconds
4.  **Dumbbell Rows:** 3 sets of 10-12 reps per arm
5.  **Jumping Jacks:** 3 sets of 60 seconds

**Workout B: Cardio & Core** (Wednesday)
1.  **Running/Jogging:** 20-30 minutes at a steady pace
2.  **Crunches:** 3 sets of 15-20 reps
3.  **Leg Raises:** 3 sets of 15-20 reps
4.  **Burpees:** 3 sets of 8-10 reps

Remember to warm up before each workout and cool down afterwards. Stay consistent and listen to your body!
`;
      setWorkoutPlan(mockPlan);
      localStorage.setItem('workoutPlan', mockPlan);
      setIsLoading(false);
    }, 3000);
  };

  const CurrentStepComponent = steps[step]?.component;

  const totalSteps = steps.length;
  const progress = (step / totalSteps) * 100;

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
    }),
  };

  return (
    <div className="w-full max-w-4xl rounded-2xl bg-card p-4 sm:p-8 shadow-2xl">
      <div className="mb-8 flex items-center justify-between">
        <Logo className={step > 0 ? 'hidden sm:flex' : ''} />
        {step > 0 && step <= totalSteps && (
          <div className="w-full sm:w-1/2">
            <Progress value={progress} className="h-3" />
          </div>
        )}
      </div>

      <div className="overflow-hidden relative min-h-[550px]">
        <AnimatePresence initial={false} custom={animationDirection}>
          <motion.div
            key={step}
            custom={animationDirection}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="absolute w-full"
          >
            {step < totalSteps ? (
              <CurrentStepComponent
                formData={formData}
                updateFormData={updateFormData}
                onNext={handleNext}
                onBack={handleBack}
                onSubmit={handleSubmit}
                isFirstStep={step === 0}
                isLastStep={step === totalSteps - 1}
              />
            ) : isLoading ? (
              <LoadingStep />
            ) : (
              <ResultStep workoutPlan={workoutPlan} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
