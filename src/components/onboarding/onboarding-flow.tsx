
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
import { Button } from '../ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { WorkoutPlan } from '@/app/dashboard/page';

export type FormData = PersonalizedWorkoutPlanInput;

const initialFormData: FormData = {
  age: 30,
  gender: 'male',
  height: 180,
  weight: 75,
  workoutFrequency: '1-2 times a week',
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
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlan | null>(null);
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
    { component: MotivationStep, canProceed: () => {
        const { confidenceGoal, stressGoal, bestSelfGoal } = formData;
        return confidenceGoal || stressGoal || bestSelfGoal;
    }},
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
    // For now, we'll simulate a delay and a structured response.
    setTimeout(() => {
        const mockPlan: WorkoutPlan = [
          { day: 'Monday', workoutType: 'Full Body Strength A', isRestDay: false, completed: false, exercises: [
            { name: 'Push-ups', sets: 3, reps: '8-12' },
            { name: 'Squats', sets: 3, reps: '10-15' },
            { name: 'Plank', sets: 3, reps: '30s hold' },
            { name: 'Dumbbell Rows', sets: 3, reps: '10-12/arm' },
          ]},
          { day: 'Tuesday', workoutType: 'Rest', isRestDay: true, completed: false, exercises: []},
          { day: 'Wednesday', workoutType: 'Cardio & Core', isRestDay: false, completed: false, exercises: [
            { name: 'Jumping Jacks', sets: 3, reps: '60s' },
            { name: 'Crunches', sets: 3, reps: '15-20' },
            { name: 'Leg Raises', sets: 3, reps: '15-20' },
            { name: 'Burpees', sets: 3, reps: '8-10' },
          ]},
          { day: 'Thursday', workoutType: 'Rest', isRestDay: true, completed: false, exercises: []},
          { day: 'Friday', workoutType: 'Full Body Strength B', isRestDay: false, completed: false, exercises: [
            { name: 'Dumbbell Press', sets: 3, reps: '8-12' },
            { name: 'Lunges', sets: 3, reps: '10-12/leg' },
            { name: 'Glute Bridges', sets: 3, reps: '15-20' },
            { name: 'Bicep Curls', sets: 3, reps: '10-12/arm' },
          ]},
          { day: 'Saturday', workoutType: 'Active Recovery', isRestDay: false, completed: false, exercises: [
            { name: 'Light Jogging', sets: 1, reps: '20-30 min' },
            { name: 'Stretching', sets: 1, reps: '10-15 min' },
          ]},
          { day: 'Sunday', workoutType: 'Rest', isRestDay: true, completed: false, exercises: []},
        ];
      setWorkoutPlan(mockPlan);
      localStorage.setItem('workoutPlan', JSON.stringify(mockPlan));
      setIsLoading(false);
    }, 3000);
  };

  const CurrentStepComponent = steps[step]?.component;
  const currentStepInfo = steps[step];

  const isFirstStep = step === 0;
  const isLastStep = step === steps.length - 1;

  let canProceed = true;
  if (currentStepInfo && 'canProceed' in currentStepInfo && typeof currentStepInfo.canProceed === 'function') {
      canProceed = currentStepInfo.canProceed();
  }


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
    <div className="relative w-full max-w-4xl rounded-2xl bg-card p-4 shadow-2xl sm:p-8">
      <div className="mb-8 flex items-center justify-between">
        <Logo className={step > 0 ? 'hidden sm:flex' : ''} />
        {step > 0 && step <= totalSteps && (
          <div className="w-full sm:w-1/2">
            <Progress value={progress} className="h-3" />
          </div>
        )}
      </div>

      <div className="overflow-hidden relative min-h-[550px] pb-24">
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
              />
            ) : isLoading ? (
              <LoadingStep />
            ) : (
              <ResultStep workoutPlan={workoutPlan} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

       {step > 0 && step < totalSteps && (
         <div className="absolute bottom-8 left-8 right-8 flex justify-between">
          {!isFirstStep ? (
            <Button variant="ghost" onClick={handleBack} className="transition-transform hover:scale-105">
              <ArrowLeft className="mr-2" />
              Back
            </Button>
          ) : (
            <div />
          )}
          
          {isLastStep ? (
            <Button onClick={handleSubmit} size="lg" disabled={!canProceed} className="transition-transform hover:scale-105 active:scale-95">
              Generate My Plan
              <ArrowRight className="ml-2" />
            </Button>
          ) : (
            <Button onClick={handleNext} size="lg" disabled={!canProceed} className="transition-transform hover:scale-105 active:scale-95">
              Next
              <ArrowRight className="ml-2" />
            </Button>
          )}
         </div>
        )}

        {step === 0 && (
             <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
                <Button onClick={handleNext} size="lg" className="transition-transform hover:scale-105 active:scale-95">
                    Start Your Journey
                    <ArrowRight className="ml-2" />
                </Button>
            </div>
        )}
    </div>
  );
}
