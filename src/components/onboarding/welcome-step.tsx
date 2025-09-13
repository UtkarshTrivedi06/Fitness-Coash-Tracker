'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import React from 'react';

type WelcomeStepProps = {
  onNext: () => void;
};

export function WelcomeStep({ onNext }: WelcomeStepProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center h-[450px]">
      <h2 className="font-headline text-4xl font-bold text-foreground mb-4">
        Welcome to Motivate AI
      </h2>
      <p className="text-muted-foreground text-lg mb-8 max-w-md">
        Your personalized fitness journey starts now. Let&apos;s build the perfect
        plan for you.
      </p>
      <Button onClick={onNext} size="lg" className="transition-transform hover:scale-105 active:scale-95">
        Start Your Journey
        <ArrowRight className="ml-2" />
      </Button>
    </div>
  );
}
