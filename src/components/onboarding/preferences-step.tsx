'use client';
import { QuizStep } from './quiz-step';
import type { FormData } from './onboarding-flow';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type PreferencesStepProps = {
  formData: FormData;
  updateFormData: (field: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
};

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function PreferencesStep({ formData, updateFormData, onNext, onBack }: PreferencesStepProps) {

  const toggleDay = (day: string) => {
    const currentDays = formData.preferredWorkoutDays;
    const newDays = currentDays.includes(day)
      ? currentDays.filter(d => d !== day)
      : [...currentDays, day];
    updateFormData({ preferredWorkoutDays: newDays });
  };

  return (
    <QuizStep
      title="Your Preferences"
      description="How do you want to work out? Let's make it fit your life."
      onNext={onNext}
      onBack={onBack}
      isFirstStep={false}
      isLastStep={false}
      onSubmit={() => {}}
    >
      <div className="w-full max-w-md space-y-6 text-left">
        <div className="space-y-3">
          <Label>Which days do you want to work out?</Label>
          <div className="flex justify-between gap-1">
            {daysOfWeek.map(day => (
              <Button
                key={day}
                variant={formData.preferredWorkoutDays.includes(day) ? 'default' : 'outline'}
                size="icon"
                className="rounded-full transition-all"
                onClick={() => toggleDay(day)}
              >
                {day.charAt(0)}
              </Button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <Label>How many days per week?</Label>
           <div className="flex items-center gap-4">
            <Slider
              value={[formData.workoutsPerWeek]}
              onValueChange={(value) => updateFormData({ workoutsPerWeek: value[0] })}
              min={2}
              max={6}
              step={1}
            />
            <span className="font-bold text-lg w-20 text-center">{formData.workoutsPerWeek} days</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Preferred duration?</Label>
            <Select value={formData.preferredWorkoutDuration} onValueChange={(val) => updateFormData({preferredWorkoutDuration: val})}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="15">15 mins</SelectItem>
                <SelectItem value="30">30 mins</SelectItem>
                <SelectItem value="45">45 mins</SelectItem>
                <SelectItem value="60+">60+ mins</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Workout style?</Label>
            <Select value={formData.workoutStyle} onValueChange={(val) => updateFormData({workoutStyle: val})}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="short intense">Short & Intense</SelectItem>
                <SelectItem value="longer steady">Longer & Steady</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </QuizStep>
  );
}
