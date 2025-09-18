
'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Dumbbell, Flame, Target, Lightbulb, Trophy, Star } from 'lucide-react';
import Link from 'next/link';

const weeklyData = [
  { day: 'Mon', workouts: 1 },
  { day: 'Tue', workouts: 0 },
  { day: 'Wed', workouts: 1 },
  { day: 'Thu', workouts: 0 },
  { day: 'Fri', workouts: 1 },
  { day: 'Sat', workouts: 1 },
  { day: 'Sun', workouts: 0 },
];

export default function NewDashboardPage() {
  const completedDays = weeklyData.filter(d => d.workouts > 0).length;
  const totalDays = weeklyData.length;
  const progressPercentage = (completedDays / totalDays) * 100;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-xl font-bold">Dashboard</h1>
          <nav className="flex items-center gap-4">
            <Link href="/dashboard/plan" passHref>
              <Button variant="ghost">Workout Plan</Button>
            </Link>
            <Link href="/tracker" passHref>
              <Button variant="ghost">Tracker</Button>
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1 bg-muted/20">
        <div className="container mx-auto p-4 md:p-8">
          {/* Welcome Header */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-3xl font-bold tracking-tight">
                    Welcome Back!
                  </CardTitle>
                  <CardDescription className="text-lg">
                    Here's a look at your week. Keep up the great work.
                  </CardDescription>
                </div>
                <Badge
                  variant="default"
                  className="flex items-center gap-2 bg-amber-500 text-white"
                >
                  <Flame className="size-4" /> 5 Day Streak!
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <Progress value={progressPercentage} className="h-3 flex-1" />
                <span className="text-sm font-medium text-muted-foreground">
                  {completedDays} / {totalDays} workouts
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Main Grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Left Column */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 gap-6">
                {/* Today's Workout */}
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Dumbbell className="text-primary" /> Today's Workout: Full Body Strength
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>- Push-ups: 3 sets of 12 reps</li>
                      <li>- Squats: 3 sets of 15 reps</li>
                      <li>- Plank: 3 sets, 45s hold</li>
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full lg:w-auto">Start Now</Button>
                  </CardFooter>
                </Card>

                {/* Performance Insights */}
                <Card className="shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Trophy /> Performance Insights
                    </CardTitle>
                    <CardDescription>
                      Your workout consistency this week.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={weeklyData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="day" axisLine={false} tickLine={false} />
                        <YAxis allowDecimals={false} axisLine={false} tickLine={false} />
                        <Tooltip
                          cursor={{ fill: 'hsl(var(--accent))' }}
                          contentStyle={{
                            background: 'hsl(var(--card))',
                            borderRadius: 'var(--radius)',
                            border: '1px solid hsl(var(--border))',
                          }}
                        />
                        <Bar
                          dataKey="workouts"
                          fill="hsl(var(--primary))"
                          radius={[4, 4, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Right Column */}
            <div className="grid grid-cols-1 gap-6">
              {/* Streaks & Rewards */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Flame /> Streaks & Rewards
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-around text-center">
                  <div>
                    <p className="text-3xl font-bold">5</p>
                    <p className="text-sm text-muted-foreground">Day Streak</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold">3</p>
                    <p className="text-sm text-muted-foreground">Badges</p>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col items-start">
                    <p className="text-sm font-medium mb-2">Next Milestone: 10-day streak!</p>
                    <Progress value={50} className="h-2" />
                </CardFooter>
              </Card>

              {/* Personal Goals */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target /> Personal Goals
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-2">Goal: Feel more confident</p>
                  <Progress value={75} className="h-2" />
                </CardContent>
              </Card>

              {/* Motivation */}
              <Card className="bg-primary/10 border-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-primary">
                    <Lightbulb /> Daily Motivation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="italic">
                    "The only bad workout is the one that didn't happen."
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
