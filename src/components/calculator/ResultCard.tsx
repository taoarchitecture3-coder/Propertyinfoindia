import React from 'react';
import { cn } from '@/lib/utils';

interface ResultCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  variant?: 'primary' | 'secondary' | 'accent' | 'default';
  className?: string;
  icon?: React.ReactNode;
}

export const ResultCard: React.FC<ResultCardProps> = ({
  label,
  value,
  subtext,
  variant = 'default',
  className,
  icon
}) => {
  const variants = {
    primary: "bg-primary text-primary-foreground border-primary",
    secondary: "bg-secondary text-secondary-foreground border-border",
    accent: "bg-accent text-accent-foreground border-accent",
    default: "bg-card text-card-foreground border-border",
  };

  return (
    <div className={cn(
      "p-6 rounded-xl border shadow-sm transition-all duration-300 hover:shadow-md",
      variants[variant],
      className
    )}>
      <div className="flex items-start justify-between">
        <div>
          <p className={cn("text-xs font-bold uppercase tracking-wider mb-1", 
            variant === 'primary' ? "text-primary-foreground/70" : "text-muted-foreground"
          )}>
            {label}
          </p>
          <div className="text-2xl md:text-3xl font-bold tracking-tight">
            {value}
          </div>
          {subtext && (
            <p className={cn("text-xs mt-2 font-medium",
              variant === 'primary' ? "text-primary-foreground/60" : "text-muted-foreground"
            )}>
              {subtext}
            </p>
          )}
        </div>
        {icon && (
          <div className={cn("p-2 rounded-lg", 
            variant === 'primary' ? "bg-white/10 text-white" : "bg-secondary text-primary"
          )}>
            {icon}
          </div>
        )}
      </div>
    </div>
  );
};
