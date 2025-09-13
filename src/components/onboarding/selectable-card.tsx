import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import React from 'react';

type SelectableCardProps = {
  children: React.ReactNode;
  value: string;
  selectedValue: string;
  onClick: (value: string) => void;
  className?: string;
};

export function SelectableCard({
  children,
  value,
  selectedValue,
  onClick,
  className,
}: SelectableCardProps) {
  const isSelected = value === selectedValue;
  return (
    <Card
      className={cn(
        'cursor-pointer transition-all duration-200 ease-in-out',
        'hover:shadow-lg hover:-translate-y-1',
        isSelected
          ? 'ring-2 ring-primary shadow-2xl'
          : 'shadow-md',
        className
      )}
      onClick={() => onClick(value)}
    >
      <CardContent className="relative p-4 flex flex-col items-center justify-center gap-4">
        {children}
        {isSelected && (
          <div className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <CheckCircle className="h-4 w-4" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
