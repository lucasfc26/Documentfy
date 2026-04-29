import * as React from 'react';
import { cn } from '@/lib/utils';

type BasicProps = React.HTMLAttributes<HTMLDivElement>;

function DropdownMenu({ children }: { children: React.ReactNode }) {
  return <div className="relative inline-block">{children}</div>;
}

function DropdownMenuTrigger({
  asChild,
  children,
  ...props
}: {
  asChild?: boolean;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  if (asChild) {
    return <>{children}</>;
  }
  return (
    <button type="button" {...props}>
      {children}
    </button>
  );
}

function DropdownMenuContent({ className, ...props }: BasicProps & { align?: 'start' | 'center' | 'end' }) {
  return (
    <div
      className={cn(
        'absolute right-0 z-50 mt-2 min-w-[8rem] rounded-md border bg-popover p-1 text-popover-foreground shadow-md',
        className,
      )}
      {...props}
    />
  );
}

function DropdownMenuItem({ className, ...props }: BasicProps) {
  return (
    <div
      className={cn('relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm', className)}
      {...props}
    />
  );
}

function DropdownMenuSeparator({ className, ...props }: BasicProps) {
  return <div className={cn('-mx-1 my-1 h-px bg-muted', className)} {...props} />;
}

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
};
