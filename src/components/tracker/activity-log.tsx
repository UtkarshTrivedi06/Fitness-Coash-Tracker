
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, Edit, Dumbbell, Footprints, Flame, Bed, Scale } from 'lucide-react';
import type { Activity, Metric } from './types';
import { format, parseISO } from 'date-fns';
import { AnimatePresence, motion } from 'framer-motion';

type ActivityLogProps = {
  activities: Activity[];
  onDelete: (id: string) => void;
};

const metricIcons: Record<Metric | 'workout', React.ReactNode> = {
    steps: <Footprints className="size-5" />,
    calories: <Flame className="size-5" />,
    sleep: <Bed className="size-5" />,
    weight: <Scale className="size-5" />,
    workout: <Dumbbell className="size-5" />
};

export function ActivityLog({ activities, onDelete }: ActivityLogProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity Log</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <AnimatePresence>
            {activities.length > 0 ? (
              activities.map((activity, index) => (
                <motion.div
                  key={activity.id}
                  layout
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100, transition: { duration: 0.3 } }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center justify-between rounded-lg border bg-card p-3 shadow-sm"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                        {metricIcons[activity.metric as Metric | 'workout']}
                    </div>
                    <div>
                      <p className="font-semibold capitalize">
                        {activity.metric}: {activity.value.toLocaleString()} {activity.unit}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {format(parseISO(activity.timestamp), "MMM d, h:mm a")} {activity.note && `- ${activity.note}`}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Edit className="size-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={() => onDelete(activity.id)}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </motion.div>
              ))
            ) : (
              <p className="text-center text-muted-foreground">No activities logged yet.</p>
            )}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}
