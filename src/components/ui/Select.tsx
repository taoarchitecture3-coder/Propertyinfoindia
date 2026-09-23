"use client";

import React, { useState, useRef, useEffect, forwardRef } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ChevronDown, Check } from 'lucide-react';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface SelectProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  helperText?: string;
  options: { value: string; label: string; subtext?: string }[];
  value?: string;
  onChange?: (e: { target: { value: string; name?: string } }) => void;
}

const Select = forwardRef<HTMLButtonElement, SelectProps>(
  ({ className, label, error, icon, helperText, options, value, onChange, placeholder = "Select an option", disabled, name, id, ...props }, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const selectedOption = options.find(opt => opt.value === value);

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          setIsOpen(false);
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (optionValue: string) => {
      if (onChange) {
        onChange({ target: { value: optionValue, name } });
      }
      setIsOpen(false);
    };

    return (
      <div className="w-full" ref={containerRef}>
        {label && (
          <label className="block text-[13px] font-bold text-foreground mb-2 uppercase tracking-[0.06em]">
            {label}
          </label>
        )}
        <div className="relative">
          <button
            type="button"
            onClick={() => !disabled && setIsOpen(!isOpen)}
            className={cn(
              "input-field flex items-center justify-between text-left cursor-pointer relative min-h-[46px]",
              icon && "pl-10",
              error && "border-destructive focus:border-destructive",
              disabled && "opacity-50 cursor-not-allowed bg-black/5",
              className
            )}
            disabled={disabled}
            ref={ref}
            id={id}
            name={name}
            {...props as any}
          >
            {icon && (
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
                {icon}
              </div>
            )}
            <span className={cn("block truncate pr-6 text-[15px] font-bold", (!selectedOption || value === "") ? "text-muted-foreground" : "text-foreground")}>
              {selectedOption ? selectedOption.label : placeholder}
            </span>
            <ChevronDown className={cn("absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground transition-transform duration-200", isOpen && "rotate-180")} />
          </button>

          {isOpen && (
            <div className="absolute z-50 w-full mt-0 bg-white border-2 border-border border-t-0 rounded-none max-h-64 overflow-y-auto focus:outline-none">
              {options.map((option) => (
                <div
                  key={option.value}
                  onClick={() => handleSelect(option.value)}
                  className={cn(
                    "px-4 py-3 cursor-pointer flex items-center justify-between group transition-colors border-b border-border last:border-0",
                    option.value === value 
                      ? "bg-primary text-white" 
                      : "hover:bg-black/5 text-foreground"
                  )}
                >
                  <div className="flex flex-col">
                    <span className={cn("font-bold text-[15px]")}>
                      {option.label}
                    </span>
                    {option.subtext && (
                      <span className={cn("text-[13px] mt-0.5", option.value === value ? "text-white/80" : "text-muted-foreground")}>
                        {option.subtext}
                      </span>
                    )}
                  </div>
                  {option.value === value && (
                    <Check className="h-4 w-4 text-white shrink-0 ml-2" />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
        {helperText && !error && (
          <p className="mt-2 text-[13px] text-muted-foreground">{helperText}</p>
        )}
        {error && (
          <p className="mt-2 text-[13px] text-accent font-bold">{error}</p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";

export { Select };
