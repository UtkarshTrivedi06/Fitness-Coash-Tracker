
'use client';

import { useEffect, useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Dumbbell, Zap } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { Logo } from '@/components/logo';
import { WorkoutDayCard } from '@/components/dashboard/workout-day-card';
import { WorkoutProgress } from '@/components/dashboard/workout-progress';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';

export type Exercise = {
  name: string;
  sets: number;
  reps: string;
};

export type WorkoutDay = {
  day: string;
  workoutType: string;
  exercises: Exercise[];
  isRestDay: boolean;
  completed: boolean;
};

export type WorkoutPlan = WorkoutDay[];

export default function WorkoutPlanPage() {
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlan | null>(null);
  const [activeDay, setActiveDay] = useState<string | undefined>(
    new Date().toLocaleDateString('en-US', { weekday: 'long' })
  );
  const isMobile = useIsMobile();

  useEffect(() => {
    const storedPlan = localStorage.getItem('workoutPlan');
    if (storedPlan) {
      try {
        const parsedPlan = JSON.parse(storedPlan);
        setWorkoutPlan(parsedPlan);
      } catch (error) {
        console.error('Failed to parse workout plan:', error);
        // Handle legacy string format if needed
        const legacyPlan: WorkoutPlan = [
          {
            day: 'Monday',
            workoutType: 'Full Body Strength',
            isRestDay: false,
            completed: false,
            exercises: [{ name: storedPlan, sets: 1, reps: '' }],
          },
        ];
        setWorkoutPlan(legacyPlan);
      }
    }
  }, []);

  const handleToggleComplete = (day: string) => {
    setWorkoutPlan(prevPlan => {
      if (!prevPlan) return null;
      const newPlan = prevPlan.map(workoutDay =>
        workoutDay.day === day
          ? { ...workoutDay, completed: !workoutDay.completed }
          : workoutDay
      );
      localStorage.setItem('workoutPlan', JSON.stringify(newPlan));
      return newPlan;
    });
  };

  const completedDays = workoutPlan?.filter(day => day.completed).length || 0;
  const totalWorkoutDays = workoutPlan?.filter(day => !day.isRestDay).length || 0;

  const renderDesktopView = () => (
    <>
      <WorkoutProgress
        completedDays={completedDays}
        totalDays={totalWorkoutDays}
      />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {workoutPlan?.map((day, index) => (
          <motion.div
            key={day.day}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <WorkoutDayCard
              day={day}
              onToggleComplete={handleToggleComplete}
              isToday={day.day === activeDay}
            />
          </motion.div>
        ))}
      </div>
    </>
  );

  const renderMobileView = () => (
    <>
      <WorkoutProgress
        completedDays={completedDays}
        totalDays={totalWorkoutDays}
      />
      <Accordion
        type="single"
        collapsible
        className="w-full"
        defaultValue={activeDay}
      >
        {workoutPlan?.map(day => (
          <motion.div
            key={day.day}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <AccordionItem value={day.day} className="my-2 border-0">
              <AccordionTrigger
                className={`flex rounded-lg border px-4 py-3 shadow-sm transition-all hover:no-underline ${
                  day.completed
                    ? 'border-green-300 bg-green-50/50'
                    : 'bg-card'
                } ${
                  day.day === activeDay
                    ? 'ring-2 ring-primary'
                    : ''
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <div className="text-left">
                    <p className="font-bold text-lg text-foreground">
                      {day.day}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {day.workoutType}
                    </p>
                  </div>
                  {day.completed && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500 text-white"
                    >
                      <Check size={20} />
                    </motion.div>
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-0">
                <WorkoutDayCard
                  day={day}
                  onToggleComplete={handleToggleComplete}
                  isMobile
                />
              </AccordionContent>
            </AccordionItem>
          </motion.div>
        ))}
      </Accordion>
    </>
  );

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-20 border-b bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Logo />
           <nav className="flex items-center gap-4">
            <Link href="/dashboard" passHref>
              <Button variant="ghost">Dashboard</Button>
            </Link>
            <Link href="/tracker" passHref>
              <Button variant="ghost">Tracker</Button>
            </Link>
          </nav>
        </div>
      </header>
      <main className="container mx-auto flex-1 p-4 md:p-8">
        <div className="mx-auto max-w-7xl">
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                Your Weekly Plan
              </h1>
              <p className="mt-2 text-lg text-muted-foreground">
                Stay consistent, track your progress, and reach your goals.
              </p>
            </motion.div>
          </AnimatePresence>

          {!workoutPlan ? (
            <Card>
              <CardHeader>
                <CardTitle>Loading your plan...</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  If your plan doesn&apos;t appear, please go back through the
                  onboarding flow to generate one.
                </p>
              </CardContent>
            </Card>
          ) : isMobile ? (
            renderMobileView()
          ) : (
            renderDesktopView()
          )}
        </div>
      </main>
    </div>
  );
}
