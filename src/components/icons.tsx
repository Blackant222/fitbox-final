import { cn } from '@/lib/utils';

export function AppLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('h-6 w-6', className)}
    >
      <path
        d="M21 8.25V15.75C21 17.5449 19.5449 19 17.75 19H6.25C4.45507 19 3 17.5449 3 15.75V8.25C3 6.45507 4.45507 5 6.25 5H17.75C19.5449 5 21 6.45507 21 8.25Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M8 12H16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 10V14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 10V14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
