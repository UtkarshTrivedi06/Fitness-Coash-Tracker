
'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';

export default function DashboardPage() {
  const [workoutPlan, setWorkoutPlan] = useState<string | null>(null);

  useEffect(() => {
    const storedPlan = localStorage.getItem('workoutPlan');
    if (storedPlan) {
      setWorkoutPlan(storedPlan);
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-10 border-b bg-card shadow-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Logo />
          <Button>View Progress</Button>
        </div>
      </header>
      <main className="container mx-auto flex-1 p-4 md:p-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-6 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Your Dashboard
          </h1>
          <Card>
            <CardHeader>
              <CardTitle>Your Weekly Workout</CardTitle>
            </CardHeader>
            <CardContent>
              {workoutPlan ? (
                <div
                  className="prose prose-sm max-w-none dark:prose-invert"
                  dangerouslySetInnerHTML={{
                    __html: workoutPlan.replace(/\n/g, '<br />'),
                  }}
                />
              ) : (
                <p className="text-muted-foreground">
                  Loading your workout plan... If it doesn't appear, please go
                  back through the onboarding flow.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
