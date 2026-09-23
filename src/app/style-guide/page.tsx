import React from 'react';
import { Button } from '@/components/ui/Button';

export default function StyleGuide() {
  return (
    <div className="min-h-screen bg-background p-8 md:p-16 space-y-16">
      
      <div className="space-y-4">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground">Style Guide</h1>
        <p className="text-xl text-muted-foreground max-w-2xl">
          A collection of components and tokens for the PropertyInfo India design system.
        </p>
      </div>

      {/* Typography */}
      <section className="space-y-8">
        <h2 className="text-2xl font-bold border-b border-border pb-2">Typography</h2>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <span className="text-muted-foreground">Display H1</span>
            <h1 className="col-span-2 text-6xl font-heading font-bold">The Quick Brown Fox</h1>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <span className="text-muted-foreground">Heading H2</span>
            <h2 className="col-span-2 text-4xl font-heading font-bold">Jumped Over The Lazy Dog</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <span className="text-muted-foreground">Heading H3</span>
            <h3 className="col-span-2 text-3xl font-heading font-bold">Pack My Box With Five Dozen Liquor Jugs</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <span className="text-muted-foreground">Body Text</span>
            <p className="col-span-2 text-base text-muted-foreground leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
        </div>
      </section>

      {/* Colors */}
      <section className="space-y-8">
        <h2 className="text-2xl font-bold border-b border-border pb-2">Colors</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <div className="h-24 w-full bg-primary rounded-none shadow-none"></div>
            <div className="flex justify-between text-sm">
              <span className="font-medium">Primary</span>
              <span className="text-muted-foreground">Signal Red</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-24 w-full bg-secondary rounded-none shadow-none border border-border"></div>
            <div className="flex justify-between text-sm">
              <span className="font-medium">Secondary</span>
              <span className="text-muted-foreground">Stone Gray</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-24 w-full bg-accent rounded-none shadow-none"></div>
            <div className="flex justify-between text-sm">
              <span className="font-medium">Accent</span>
              <span className="text-muted-foreground">Signal Red</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-24 w-full bg-muted rounded-none shadow-none"></div>
            <div className="flex justify-between text-sm">
              <span className="font-medium">Muted</span>
              <span className="text-muted-foreground">Gray</span>
            </div>
          </div>
        </div>
      </section>

      {/* Buttons */}
      <section className="space-y-8">
        <h2 className="text-2xl font-bold border-b border-border pb-2">Buttons</h2>
        <div className="flex flex-wrap gap-4">
          <Button variant="primary">Primary Button</Button>
          <Button variant="secondary">Secondary Button</Button>
          <Button variant="outline">Outline Button</Button>
          <Button variant="ghost">Ghost Button</Button>
        </div>
        <div className="flex flex-wrap gap-4 items-center">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </section>

      {/* Cards & Panels */}
      <section className="space-y-8">
        <h2 className="text-2xl font-bold border-b border-border pb-2">Cards & Panels</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 bg-card rounded-none border border-border shadow-none">
            <h3 className="text-lg font-bold mb-2">Standard Card</h3>
            <p className="text-muted-foreground">This is a standard card component with a subtle border and shadow.</p>
          </div>
          <div className="p-6 glass-panel rounded-none">
            <h3 className="text-lg font-bold mb-2">Glass Panel</h3>
            <p className="text-muted-foreground">This uses the .glass-panel utility for a frosted glass effect.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
