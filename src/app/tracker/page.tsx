
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/logo';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Footprints, Flame, Bed, Scale, PersonStanding, BarChart, History } from 'lucide-react';
import { DailyGoalRing } from '@/components/tracker/daily-goal-ring';
import { MetricCard } from '@/components/tracker/metric-card';
import { ActivityLog } from '@/components/tracker/activity-log';
import { LogActivityModal } from '@/components/tracker/log-activity-modal';
import type { Activity, Metric } from '@/components/tracker/types';

const mockData: { [key in Metric]: { value: number; goal: number; unit: string; history: number[] } } = {
  steps: { value: 6543, goal: 10000, unit: 'steps', history: [8, 6, 7, 9, 10, 6, 7].map(v => v * 1000) },
  calories: { value: 1240, goal: 2000, unit: 'kcal', history: [1.8, 1.6, 1.7, 1.9, 2.1, 1.8, 2.0].map(v => v * 1000) },
  sleep: { value: 7.5, goal: 8, unit: 'hrs', history: [7, 8, 6, 7.5, 8.5, 7, 8] },
  weight: { value: 75, goal: 72, unit: 'kg', history: [75.5, 75.2, 75.3, 75.1, 75.0, 74.8, 75] },
};

const mockActivityLog: Activity[] = [
    { id: '1', metric: 'workout', value: 45, unit: 'min', timestamp: new Date().toISOString(), note: 'Morning run' },
    { id: '2', metric: 'steps', value: 3200, unit: 'steps', timestamp: new Date(Date.now() - 3600000).toISOString(), note: 'Lunch walk' },
    { id: '3', metric: 'calories', value: 500, unit: 'kcal', timestamp: new Date(Date.now() - 7200000).toISOString(), note: 'Dinner' },
];


export default function TrackerPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activities, setActivities] = useState<Activity[]>(mockActivityLog);

  const handleLogActivity = (activity: Omit<Activity, 'id' | 'timestamp'>) => {
    const newActivity: Activity = {
        id: (activities.length + 1).toString(),
        timestamp: new Date().toISOString(),
        ...activity,
    };
    setActivities(prev => [newActivity, ...prev]);
  }

  const handleDeleteActivity = (id: string) => {
    setActivities(prev => prev.filter(act => act.id !== id));
  }

  return (
    <>
      <div className="flex min-h-screen flex-col bg-background">
        <header className="sticky top-0 z-20 border-b bg-card/80 backdrop-blur-sm">
          <div className="container mx-auto flex h-16 items-center justify-between px-4">
            <Logo />
            <nav className="flex items-center gap-4">
              <Link href="/dashboard" passHref>
                <Button variant="ghost">Dashboard</Button>
              </Link>
              <Link href="/dashboard/plan" passHref>
                <Button variant="ghost">Workout Plan</Button>
              </Link>
            </nav>
          </div>
        </header>

        <main className="container mx-auto flex-1 p-4 md:p-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Fitness Tracker
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Monitor your progress and stay on top of your goals.
            </p>
          </motion.div>

          {/* Daily Goal Summary */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Daily Goal Progress</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-8 md:flex-row justify-around">
              <DailyGoalRing label="Steps" value={mockData.steps.value} goal={mockData.steps.goal} />
              <DailyGoalRing label="Calories" value={mockData.calories.value} goal={mockData.calories.goal} />
              <DailyGoalRing label="Sleep" value={mockData.sleep.value} goal={mockData.sleep.goal} />
            </CardContent>
          </Card>

          {/* Metric Cards Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
             <MetricCard metric="steps" icon={<Footprints className="size-8" />} data={mockData.steps} />
             <MetricCard metric="calories" icon={<Flame className="size-8" />} data={mockData.calories} />
             <MetricCard metric="sleep" icon={<Bed className="size-8" />} data={mockData.sleep} />
             <MetricCard metric="weight" icon={<Scale className="size-8" />} data={mockData.weight} />
          </div>
            
          {/* Activity Log */}
           <ActivityLog activities={activities} onDelete={handleDeleteActivity} />
        </main>
      </div>

       {/* FAB */}
      <div className="fixed bottom-6 right-6">
        <Button
          size="lg"
          className="rounded-full shadow-lg h-16 w-16"
          onClick={() => setIsModalOpen(true)}
        >
          <Plus className="h-8 w-8" />
          <span className="sr-only">Log Activity</span>
        </Button>
      </div>
      
      {/* Log Activity Modal */}
      <LogActivityModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onLogActivity={handleLogActivity}
      />
    </>
  );
}
