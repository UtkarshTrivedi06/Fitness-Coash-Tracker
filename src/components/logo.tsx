import { Flame } from 'lucide-react';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Flame className="size-8 text-primary" />
      <h1 className="font-headline text-2xl font-bold text-foreground">
        Motivate AI
      </h1>
    </div>
  );
}
