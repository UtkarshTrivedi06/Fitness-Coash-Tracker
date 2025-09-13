import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary"
      >
        <path
          d="M16.2361 8.44464C16.8614 7.81938 17.8386 7.81938 18.4639 8.44464C19.0891 9.0699 19.0891 10.0471 18.4639 10.6724L13.3934 15.7429C12.7681 16.3682 11.7909 16.3682 11.1657 15.7429C10.5404 15.1177 10.5404 14.1404 11.1657 13.5152L16.2361 8.44464Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.53608 13.5152C4.91082 14.1404 4.91082 15.1177 5.53608 15.7429C6.16134 16.3682 7.13859 16.3682 7.76385 15.7429L12.8343 10.6724C13.4596 10.0471 13.4596 9.0699 12.8343 8.44464C12.2091 7.81938 11.2318 7.81938 10.6066 8.44464L5.53608 13.5152Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17 10L14 7"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 17L7 14"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <h1 className="font-headline text-2xl font-bold text-foreground">
        Coachify
      </h1>
    </div>
  );
}
