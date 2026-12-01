"use client";

import { type ReactNode, useEffect, useRef } from "react";

/**
 * Starts the map's marker animation when the map scrolls into view.
 *
 * The map sits mid-page, so a CSS animation that runs on load would finish
 * before anyone sees it. This island only toggles a data attribute that the
 * map's CSS keys on; it writes to the DOM directly so it never re-renders the
 * server-rendered map. Without JavaScript or IntersectionObserver the
 * attribute never appears and the map stays static and fully visible.
 */
export function ProjectLocationsMapReveal({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.dataset.reveal = "play";
          observer.disconnect();
        } else {
          element.dataset.reveal = "waiting";
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
