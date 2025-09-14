
'use client';

import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import React from 'react';

type QuizStepProps = {
  title: string;
  description: string;
  children: React.ReactNode;
  onNext: () => void;
  onBack: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
  onSubmit: () => void;
  canProceed?: boolean;
};

export function QuizStep({
  title,
  description,
  children,
  onBack,
  onNext,
  isFirstStep,
  isLastStep,
  onSubmit,
  canProceed = true,
}: QuizStepProps) {
  return (
    <div className="flex h-full min-h-[550px] flex-col text-center">
      <div className="flex flex-col items-center justify-center">
        <h2 className="font-headline text-4xl font-bold text-foreground mb-3">
          {title}
        </h2>
        <p className="text-muted-foreground text-lg mb-10 max-w-2xl">{description}</p>
      </div>
      <div className="flex-grow flex items-center justify-center">
        {children}
      </div>
      <div className="mt-auto flex justify-between items-center pt-10">
        {!isFirstStep ? (
          <Button variant="ghost" onClick={onBack} className="transition-transform hover:scale-105">
            <ArrowLeft className="mr-2" />
            Back
          </Button>
        ) : (
          <div />
        )}
        
        {isLastStep ? (
          <Button onClick={onSubmit} size="lg" disabled={!canProceed} className="transition-transform hover:scale-105 active:scale-95">
            Generate My Plan
            <ArrowRight className="ml-2" />
          </Button>
        ) : (
          <Button onClick={onNext} size="lg" disabled={!canProceed} className="transition-transform hover:scale-105 active:scale-95">
            Next
            <ArrowRight className="ml-2" />
          </Button>
        )}
      </div>
    </div>
  );
}
