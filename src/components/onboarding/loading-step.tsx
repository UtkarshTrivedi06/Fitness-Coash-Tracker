
import { Dumbbell } from 'lucide-react';

export function LoadingStep() {
  return (
    <div className="flex flex-col items-center justify-center text-center h-[550px]">
      <style>
        {`
          @keyframes dumbbell-lift {
            0%, 100% { transform: rotate(-45deg); }
            50% { transform: rotate(0deg); }
          }
        `}
      </style>
      <div
        className="text-primary"
        style={{ animation: 'dumbbell-lift 2s ease-in-out infinite' }}
      >
        <Dumbbell className="h-24 w-24" />
      </div>
      <h2 className="font-headline text-3xl font-bold text-foreground mt-8">
        Building Your Plan...
      </h2>
      <p className="text-muted-foreground mt-2">
        Our AI is crafting the perfect workout just for you.
      </p>
    </div>
  );
}
