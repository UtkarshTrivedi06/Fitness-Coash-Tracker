
'use client';

import React from 'react';

export function WelcomeStep() {
  return (
    <div className="flex flex-col items-center justify-center text-center h-[550px]">
      <h2 className="font-headline text-4xl font-bold text-foreground mb-4">
        Welcome to Coachify
      </h2>
      <p className="text-muted-foreground text-lg mb-8 max-w-md">
        Your personalized fitness journey starts now. Let&apos;s build the perfect
        plan for you.
      </p>
    </div>
  );
}
