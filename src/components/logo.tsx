import { cn } from '@/lib/utils';
import { Dumbbell } from 'lucide-react';

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Dumbbell className="h-8 w-8 text-primary" />
      <h1 className="font-headline text-2xl font-bold text-foreground">
        Coachify
      </h1>
    </div>
  );
}
