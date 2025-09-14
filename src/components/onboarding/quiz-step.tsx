
'use client';

import React from 'react';

type QuizStepProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

export function QuizStep({
  title,
  description,
  children,
}: QuizStepProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <div className="flex w-full flex-col items-center">
        <h2 className="mb-3 font-headline text-4xl font-bold text-foreground">
          {title}
        </h2>
        <p className="max-w-2xl text-lg text-muted-foreground">
          {description}
        </p>
      </div>
      <div className="flex w-full flex-grow items-center justify-center py-10">
        {children}
      </div>
    </div>
  );
}
