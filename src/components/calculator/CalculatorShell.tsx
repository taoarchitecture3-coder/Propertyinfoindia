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
  children,
  className
}) => {
  return (
    <div className={cn("w-full border-t-2 border-border pt-8 animate-fade-in", className)}>
      <div className="flex items-start justify-between pb-6 mb-8 border-b-2 border-border">
        <div>
          <h2 className="text-[26px] font-heading font-extrabold text-foreground tracking-tight">{title}</h2>
          <p className="text-[15px] text-muted-foreground mt-2">{description}</p>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-0 border border-border">
        {children}
      </div>
    </div>
  );
};

export const CalculatorInputs: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={cn("lg:w-[40%] border-b lg:border-b-0 lg:border-r border-border bg-white", className)}>
    <div className="p-6 space-y-0">
      {React.Children.map(children, (child, idx) => (
        <div key={idx} className="border-b border-border pb-6 pt-6 first:pt-0 last:border-b-0 last:pb-0">
          {child}
        </div>
      ))}
    </div>
  </div>
);

export const CalculatorResults: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={cn("lg:w-[60%] bg-surface", className)}>
    <div className="p-6 h-full">
      {children}
    </div>
  </div>
);
