
'use client';

import { motion } from 'framer-motion';

type DailyGoalRingProps = {
  label: string;
  value: number;
  goal: number;
};

export function DailyGoalRing({ label, value, goal }: DailyGoalRingProps) {
  const percentage = goal > 0 ? (value / goal) * 100 : 0;
  const circumference = 2 * Math.PI * 45; // 45 is the radius
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative h-32 w-32">
        <svg className="h-full w-full" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            strokeWidth="10"
            className="stroke-muted"
            fill="transparent"
          />
          {/* Progress circle */}
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            strokeWidth="10"
            className="stroke-primary"
            fill="transparent"
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold">{Math.round(percentage)}%</span>
        </div>
      </div>
      <p className="font-semibold">{label}</p>
      <p className="text-sm text-muted-foreground">
        {value.toLocaleString()} / {goal.toLocaleString()}
      </p>
    </div>
  );
}
