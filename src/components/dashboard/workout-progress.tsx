
'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

type WorkoutProgressProps = {
  completedDays: number;
  totalDays: number;
};

export function WorkoutProgress({
  completedDays,
  totalDays,
}: WorkoutProgressProps) {
  const progressPercentage = totalDays > 0 ? (completedDays / totalDays) * 100 : 0;
  return (
    <Card className="mb-8 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">Weekly Progress</CardTitle>
        <span className="text-sm font-bold text-muted-foreground">
          {completedDays} / {totalDays} days
        </span>
      </CardHeader>
      <CardContent>
        <Progress value={progressPercentage} className="h-3" />
        <p className="mt-2 text-xs text-right text-muted-foreground">
          {Math.round(progressPercentage)}% complete
        </p>
      </CardContent>
    </Card>
  );
}
