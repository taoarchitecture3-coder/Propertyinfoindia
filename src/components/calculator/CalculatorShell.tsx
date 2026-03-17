import React from 'react';
import { cn } from '@/lib/utils';

interface CalculatorShellProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const CalculatorShell: React.FC<CalculatorShellProps> = ({
  title,
  description,
  icon,
  children,
  className
}) => {
  return (
    <div className={cn("w-full space-y-8 animate-fade-in", className)}>
      <div className="flex items-center gap-4 pb-6 border-b border-border">
        <div className="p-3 bg-secondary rounded-xl text-primary shadow-sm">
          {icon}
        </div>
        <div>
          <h2 className="text-2xl font-heading font-bold text-foreground">{title}</h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {children}
      </div>
    </div>
  );
};

export const CalculatorInputs: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={cn("lg:col-span-5 space-y-6", className)}>
    {children}
  </div>
);

export const CalculatorResults: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={cn("lg:col-span-7 space-y-6", className)}>
    {children}
  </div>
);
