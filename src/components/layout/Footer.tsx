"use client";

import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  
  // Determine the context word based on the path
  let contextWord = "figures";
  if (pathname?.includes("calculator") || pathname?.includes("tools")) {
    contextWord = "calculators";
  } else if (pathname?.includes("cities")) {
    contextWord = "rates";
  }

  return (
    <footer className="w-full bg-background mt-16 pb-8">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-[5vw] lg:px-[72px]">
        {/* 2px divider above footer content */}
        <div className="border-t-[2px] border-border pt-6">
          <p className="text-[13px] text-muted-foreground leading-[1.6]">
            &copy; 2026 PropertyInfo India. Illustrative {contextWord} — verify figures with a licensed professional before acting.
          </p>
        </div>
      </div>
    </footer>
  );
}
