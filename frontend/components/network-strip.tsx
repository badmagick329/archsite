"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

type NetworkItem = {
  label: string;
  logo?: string;
};

type NetworkStripProps = {
  items: readonly NetworkItem[];
};

export function NetworkStrip({ items }: NetworkStripProps) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="flex border border-border/70" aria-label="Client sectors and collaborations">
      <div className="min-w-0 flex-1 overflow-hidden">
        {/* The cycle is longer than the original 32s because the larger logos widen the track; this keeps the scroll speed close to what it was. */}
        <div className={cn("flex w-max animate-[unicon-ticker_52s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none", paused && "[animation-play-state:paused]")}>
          {[...items, ...items].map((item, index) => (
            <div key={`${item.label}-${index}`} aria-hidden={index >= items.length} className="flex items-center gap-3 border-r border-border/70 px-5 py-3 text-base font-medium uppercase tracking-[0.14em] text-muted-foreground sm:gap-4 sm:px-8 sm:py-4 sm:text-lg">
              {item.logo ? (
                <div className="relative h-12 w-40 shrink-0 sm:h-16 sm:w-56">
                  <Image src={item.logo} alt={item.label} fill unoptimized sizes="(min-width: 640px) 224px, 160px" className="object-contain object-center" />
                </div>
              ) : <><span className="size-2 shrink-0 bg-primary sm:size-2.5" />{item.label}</>}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        className="shrink-0 border-l border-border/70 px-4 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:hidden"
        aria-label={paused ? "Play client logos" : "Pause client logos"}
      >
        {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
      </button>
    </div>
  );
}
