
'use client';

import type { WorkoutDay } from '@/app/dashboard/plan/page';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Dumbbell, Zap, Coffee, RefreshCw } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'framer-motion';

type WorkoutDayCardProps = {
  day: WorkoutDay;
  onToggleComplete: (day: string) => void;
  isMobile?: boolean;
  isToday?: boolean;
};

const exerciseIcons = {
  default: 'https://picsum.photos/seed/default-exercise/40/40',
  'Push-ups': 'https://picsum.photos/seed/pushups/40/40',
  'Squats': 'https://picsum.photos/seed/squats/40/40',
  'Plank': 'https://picsum.photos/seed/plank/40/40',
  'Dumbbell Rows': 'https://picsum.photos/seed/dumbbell-rows/40/40',
  'Jumping Jacks': 'https://picsum.photos/seed/jumping-jacks/40/40',
  'Crunches': 'https://picsum.photos/seed/crunches/40/40',
  'Leg Raises': 'https://picsum.photos/seed/leg-raises/40/40',
  'Burpees': 'https://picsum.photos/seed/burpees/40/40',
  'Dumbbell Press': 'https://picsum.photos/seed/dumbbell-press/40/40',
  'Lunges': 'https://picsum.photos/seed/lunges/40/40',
  'Glute Bridges': 'https://picsum.photos/seed/glute-bridges/40/40',
  'Bicep Curls': 'https://picsum.photos/seed/bicep-curls/40/40',
  'Light Jogging': 'https://picsum.photos/seed/jogging/40/40',
  'Stretching': 'https://picsum.photos/seed/stretching/40/40',
};

const getWorkoutIcon = (type: string) => {
  if (type.toLowerCase().includes('strength')) return <Dumbbell className="size-5" />;
  if (type.toLowerCase().includes('cardio')) return <Zap className="size-5" />;
  if (type.toLowerCase().includes('recovery')) return <RefreshCw className="size-5" />;
  return <Coffee className="size-5" />;
}

export function WorkoutDayCard({
  day,
  onToggleComplete,
  isMobile = false,
  isToday = false,
}: WorkoutDayCardProps) {
  const cardClasses = `h-full w-full transform transition-all duration-300 ${
    day.completed
      ? 'border-green-300 bg-green-50/50'
      : 'bg-card hover:shadow-xl hover:-translate-y-1'
  } ${isToday && !isMobile ? 'ring-2 ring-primary shadow-2xl' : ''}`;

  return (
    <Card className={cardClasses}>
      <CardHeader className={isMobile ? 'p-4' : 'p-6'}>
        {!isMobile && (
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-xl">
              {getWorkoutIcon(day.workoutType)}
              {day.day}
            </CardTitle>
            {day.completed && (
               <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-green-500 text-white"
                >
                  <Check size={18} />
                </motion.div>
            )}
          </div>
        )}
        <p className={`text-muted-foreground ${isMobile ? 'text-sm' : ''}`}>
          {day.workoutType}
        </p>
      </CardHeader>
      <CardContent className={`flex flex-col gap-3 ${isMobile ? 'px-4 pb-4' : 'px-6 pb-6'}`}>
        {day.isRestDay ? (
          <div className="flex flex-col items-center justify-center text-center h-full py-8">
            <Coffee className="size-12 text-muted-foreground" />
            <p className="mt-4 font-semibold text-lg text-muted-foreground">Rest Day</p>
            <p className="text-sm text-muted-foreground">Relax and recover.</p>
          </div>
        ) : (
          <ul className="space-y-3">
            {day.exercises.map((exercise, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                className="flex items-center gap-3"
              >
                <Image
                  src={exerciseIcons[exercise.name as keyof typeof exerciseIcons] || exerciseIcons.default}
                  alt={exercise.name}
                  width={40}
                  height={40}
                  className="rounded-full object-cover"
                  data-ai-hint="exercise illustration"
                />
                <div>
                  <p className="font-medium text-sm text-foreground">{exercise.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {exercise.sets} sets of {exercise.reps}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        )}
      </CardContent>
      {!day.isRestDay && (
        <CardFooter className={isMobile ? 'p-4 pt-0' : 'p-6 pt-0'}>
          <Button
            className="w-full transition-all"
            variant={day.completed ? 'secondary' : 'default'}
            onClick={() => onToggleComplete(day.day)}
          >
            {day.completed ? (
              <>
                <Check className="mr-2 size-4" />
                Completed
              </>
            ) : (
              'Mark as Complete'
            )}
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
