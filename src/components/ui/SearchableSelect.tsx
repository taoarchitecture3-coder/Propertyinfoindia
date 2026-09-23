"use client";

import React, { useState, useRef, useEffect, forwardRef, useMemo } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ChevronDown, Check, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface SearchableSelectProps {
  className?: string;
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  helperText?: string;
  options: { value: string; label: string; subtext?: string }[];
  value?: string;
  onChange?: (e: { target: { value: string; name?: string } }) => void;
  placeholder?: string;
  disabled?: boolean;
  name?: string;
  id?: string;
}

const SearchableSelect = forwardRef<HTMLDivElement, SearchableSelectProps>(
  ({ className, label, error, icon, helperText, options, value, onChange, placeholder = "Select an option", disabled, name, id }, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const selectedOption = options.find(opt => opt.value === value);

    const filteredOptions = useMemo(() => {
      if (!searchTerm) return options;
      return options.filter(opt => 
        opt.label.toLowerCase().includes(searchTerm.toLowerCase()) || 
        (opt.subtext && opt.subtext.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }, [options, searchTerm]);

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          setIsOpen(false);
          setSearchTerm("");
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Focus input when opened
    useEffect(() => {
      if (isOpen && inputRef.current) {
        inputRef.current.focus();
      }
    }, [isOpen]);

    const handleSelect = (optionValue: string) => {
      if (onChange) {
        onChange({ target: { value: optionValue, name } });
      }
      setIsOpen(false);
      setSearchTerm("");
    };

    return (
      <div className={cn("w-full", className)} ref={containerRef}>
        {label && (
          <label className="block text-sm font-medium text-foreground mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          <button
            type="button"
            onClick={() => !disabled && setIsOpen(!isOpen)}
            className={cn(
              "input-field flex items-center justify-between text-left cursor-pointer relative min-h-[46px] w-full",
              icon && "pl-10",
              error && "border-destructive focus:border-destructive focus:ring-destructive/20",
              disabled && "opacity-50 cursor-not-allowed bg-slate-100",
            )}
            disabled={disabled}
            id={id}
          >
            {icon && (
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
                {icon}
              </div>
            )}
            <span className={cn("block truncate pr-6", (!selectedOption || value === "") ? "text-muted-foreground" : "text-foreground")}>
              {selectedOption ? selectedOption.label : placeholder}
            </span>
            <ChevronDown className={cn("absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-transform duration-200", isOpen && "rotate-180")} />
          </button>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className="absolute z-50 w-full mt-1.5 bg-white border border-slate-200 rounded-none shadow-none overflow-hidden focus:outline-none"
              >
                <div className="p-2 border-b border-slate-100 bg-slate-50/50">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      ref={inputRef}
                      type="text"
                      className="w-full bg-white border border-slate-200 rounded-none pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      placeholder="Type to search..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                </div>
                
                <div className="max-h-60 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent p-1">
                  {filteredOptions.length === 0 ? (
                    <div className="py-4 text-center text-sm text-muted-foreground">
                      No results found
                    </div>
                  ) : (
                    filteredOptions.map((option) => (
                      <div
                        key={option.value}
                        onClick={() => handleSelect(option.value)}
                        className={cn(
                          "px-3 py-2.5 rounded-none cursor-pointer flex items-center justify-between group transition-colors",
                          option.value === value 
                            ? "bg-primary/5 text-primary" 
                            : "hover:bg-slate-50 text-slate-700"
                        )}
                      >
                        <div className="flex flex-col">
                          <span className={cn("font-medium text-sm", option.value === value && "font-semibold")}>
                            {option.label}
                          </span>
                          {option.subtext && (
                            <span className={cn("text-xs mt-0.5", option.value === value ? "text-primary/70" : "text-slate-400")}>
                              {option.subtext}
                            </span>
                          )}
                        </div>
                        {option.value === value && (
                          <Check className="h-4 w-4 text-primary shrink-0 ml-2" />
                        )}
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {helperText && !error && (
          <p className="mt-1.5 text-xs text-muted-foreground">{helperText}</p>
        )}
        {error && (
          <p className="mt-1.5 text-xs text-destructive font-medium">{error}</p>
        )}
      </div>
    );
  }
);

SearchableSelect.displayName = "SearchableSelect";

export { SearchableSelect };
