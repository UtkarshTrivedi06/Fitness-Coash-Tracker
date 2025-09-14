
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
    <div className="flex flex-col text-center min-h-[550px]">
      <div>
        <h2 className="font-headline text-3xl font-bold text-foreground mb-2">
          {title}
        </h2>
        <p className="text-muted-foreground mb-8">{description}</p>
      </div>
      <div className="flex-grow flex items-center justify-center px-4">
        {children}
      </div>
      <div className="mt-auto flex justify-between items-center pt-8">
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
