
'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Activity, Metric } from './types';

type LogActivityModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onLogActivity: (activity: Omit<Activity, 'id' | 'timestamp'>) => void;
};

const metrics: { value: Metric | 'workout'; label: string, unit: string }[] = [
  { value: 'steps', label: 'Steps', unit: 'steps' },
  { value: 'calories', label: 'Calories', unit: 'kcal' },
  { value: 'sleep', label: 'Sleep', unit: 'hrs' },
  { value: 'weight', label: 'Weight', unit: 'kg' },
  { value: 'workout', label: 'Workout', unit: 'min' },
];

export function LogActivityModal({ isOpen, onClose, onLogActivity }: LogActivityModalProps) {
  const [metric, setMetric] = useState<Metric | 'workout'>('steps');
  const [value, setValue] = useState('');
  const [note, setNote] = useState('');
  
  const selectedMetric = metrics.find(m => m.value === metric);

  const handleSubmit = () => {
    if (!value || !metric) return;
    onLogActivity({
      metric,
      value: parseFloat(value),
      unit: selectedMetric?.unit || '',
      note,
    });
    onClose();
    setValue('');
    setNote('');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Log New Activity</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="metric" className="text-right">
              Metric
            </Label>
            <Select onValueChange={(val) => setMetric(val as Metric)} defaultValue={metric}>
                <SelectTrigger className="col-span-3"><SelectValue /></SelectTrigger>
                <SelectContent>
                    {metrics.map(m => (
                        <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="value" className="text-right">
              Value ({selectedMetric?.unit})
            </Label>
            <Input
              id="value"
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="note" className="text-right">
              Note
            </Label>
            <Input
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="col-span-3"
              placeholder="(Optional)"
            />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">Cancel</Button>
          </DialogClose>
          <Button type="submit" onClick={handleSubmit}>Log Activity</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
