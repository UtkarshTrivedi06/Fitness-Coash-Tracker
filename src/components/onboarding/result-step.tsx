
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, PartyPopper } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import type { WorkoutPlan } from '@/app/dashboard/page';

type ResultStepProps = {
  workoutPlan: WorkoutPlan | null;
};

export function ResultStep({ workoutPlan }: ResultStepProps) {
  const router = useRouter();

  const handleStartWorkout = () => {
    router.push('/dashboard');
  };

  const getPlanSummary = () => {
    if (!workoutPlan) return 'No plan generated.';
    const workoutDays = workoutPlan.filter(d => !d.isRestDay).length;
    return `A ${workoutDays}-day plan featuring a mix of strength, cardio, and active recovery.`;
  };

  return (
    <div className="flex h-[550px] flex-col items-center justify-center text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.5,
          delay: 0.2,
          ease: [0, 0.71, 0.2, 1.01],
        }}
        className="flex flex-col items-center"
      >
        <div className="relative mb-4">
          <PartyPopper className="absolute -left-10 -top-2 h-8 w-8 text-yellow-400" style={{ transform: 'rotate(-20deg)' }}/>
          <CheckCircle className="h-20 w-20 text-green-500" />
          <PartyPopper className="absolute -right-10 -top-2 h-8 w-8 text-blue-400" style={{ transform: 'rotate(20deg)' }}/>
        </div>

        <h2 className="font-headline text-3xl font-bold text-foreground">
          Your Plan is Ready!
        </h2>
        <p className="mb-6 mt-2 max-w-sm text-muted-foreground">
          Congratulations on taking the first step. Here&apos;s the personalized workout
          plan our AI has crafted just for you.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="w-full text-left shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl">Your Weekly Workout</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="prose prose-sm max-w-none dark:prose-invert text-muted-foreground">
                {getPlanSummary()}
            </p>
          </CardContent>
        </Card>
        <Button
          size="lg"
          className="mt-6 w-full shadow-lg transition-transform hover:scale-105"
          onClick={handleStartWorkout}
        >
          Let's Go!
        </Button>
      </motion.div>
    </div>
  );
}
