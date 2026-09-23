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
    primary: "bg-primary text-primary-foreground border-b-[2px] border-border",
    secondary: "bg-secondary text-secondary-foreground border-b border-border",
    accent: "bg-accent text-accent-foreground border-b-[2px] border-border",
    default: "bg-transparent text-foreground border-b border-border",
  };

  return (
    <div className={cn(
      "p-6 transition-all duration-300",
      variants[variant],
      className
    )}>
      <div className="flex items-start justify-between">
        <div>
          <p className={cn("text-[13px] font-semibold uppercase tracking-[0.06em] mb-1", 
            (variant === 'primary' || variant === 'accent') ? "text-primary-foreground/90" : "text-muted-foreground"
          )}>
            {label}
          </p>
          <div className="text-[30px] font-heading font-extrabold tracking-tight">
            {value}
          </div>
          {subtext && (
            <p className={cn("text-[13px] mt-2 font-medium",
              (variant === 'primary' || variant === 'accent') ? "text-primary-foreground/80" : "text-muted-foreground"
            )}>
              {subtext}
            </p>
          )}
        </div>
        {icon && (
          <div className={cn("p-2", 
            (variant === 'primary' || variant === 'accent') ? "text-white" : "text-primary"
          )}>
            {icon}
          </div>
        )}
      </div>
    </div>
  );
};
