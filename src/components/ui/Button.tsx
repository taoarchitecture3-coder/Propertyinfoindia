import React, { ButtonHTMLAttributes, forwardRef } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Loader2 } from 'lucide-react';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
    const variants = {
      primary: "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 active:scale-[0.98] ring-offset-2 focus-visible:ring-2 focus-visible:ring-primary",
      secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80 active:scale-[0.98] ring-offset-2 focus-visible:ring-2 focus-visible:ring-secondary",
      outline: "bg-background text-foreground border border-input hover:bg-accent hover:text-accent-foreground active:scale-[0.98] ring-offset-2 focus-visible:ring-2 focus-visible:ring-primary",
      ghost: "bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground active:scale-[0.98] ring-offset-2 focus-visible:ring-2 focus-visible:ring-primary",
    };

    const sizes = {
      sm: "h-9 px-4 text-sm rounded-md",
      md: "h-11 px-6 text-base rounded-md",
      lg: "h-14 px-8 text-lg rounded-md",
    };

    return (
      <button
        className={cn(
          "inline-flex items-center justify-center font-medium transition-all duration-200 select-none disabled:opacity-50 disabled:pointer-events-none",
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
