
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useRouter } from 'next/navigation';

type ResultStepProps = {
  workoutPlan: string | null;
};

export function ResultStep({ workoutPlan }: ResultStepProps) {
  const router = useRouter();

  const handleStartWorkout = () => {
    router.push('/dashboard');
  };

  return (
    <div className="flex flex-col items-center justify-center text-center h-[450px]">
      <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
      <h2 className="font-headline text-3xl font-bold text-foreground">
        Your Plan is Ready!
      </h2>
      <p className="text-muted-foreground mb-6">
        Here&apos;s your personalized workout plan. Let&apos;s get started!
      </p>
      <Card className="w-full text-left">
        <CardHeader>
          <CardTitle>Your Weekly Workout</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-40">
            <div
              className="prose prose-sm dark:prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: workoutPlan?.replace(/\n/g, '<br />') || '' }}
            />
          </ScrollArea>
        </CardContent>
      </Card>
      <Button size="lg" className="mt-6 w-full" onClick={handleStartWorkout}>
        Start First Workout
      </Button>
    </div>
  );
}
