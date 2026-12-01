import { type CSSProperties } from "react";

import { cn } from "@/lib/utils";

import {
  MAP_HEIGHT,
  MAP_WIDTH,
  type MapLocation,
  mapLocations,
  mapPaths,
} from "./project-locations-map-data";
import styles from "./project-locations-map.module.css";
import { ProjectLocationsMapReveal } from "./project-locations-map-reveal";

const pakistanRegions = mapLocations.filter(
  (location) => location.group === "pakistan" && location.kind === "region",
);
const abroad = mapLocations.filter((location) => location.group === "abroad");

function citiesIn(regionId: string) {
  return mapLocations.filter((location) => location.parent === regionId);
}

/** Where a leader line meets its label: just off the anchored text edge. */
function leaderEnd(location: MapLocation) {
  const gap = location.labelAnchor === "end" ? 6 : -6;
  return { x: location.labelX + gap, y: location.labelY };
}

function Marker({ location, index }: { location: MapLocation; index: number }) {
  const isCity = location.kind === "city";
  const leader = location.leader ? leaderEnd(location) : null;

  return (
    <g
      className={styles.marker}
      style={{ "--marker-index": index } as CSSProperties}
    >
      {leader ? (
        <line
          x1={location.x}
          y1={location.y}
          x2={leader.x}
          y2={leader.y}
          className="stroke-primary"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ) : null}
      {isCity ? null : (
        <circle
          cx={location.x}
          cy={location.y}
          r={10}
          className={cn(styles.pulse, "fill-none stroke-primary")}
          strokeWidth={3}
        />
      )}
      <circle
        cx={location.x}
        cy={location.y}
        r={isCity ? 6 : 10}
        className={cn(
          "stroke-background",
          isCity ? "fill-foreground" : "fill-primary",
        )}
        strokeWidth={3}
      />
      <text
        x={location.labelX}
        y={location.labelY}
        dy="0.35em"
        textAnchor={location.labelAnchor}
        className={isCity ? styles.cityLabel : styles.label}
      >
        {location.shortLabel ? (
          <>
            <tspan className={styles.short}>{location.shortLabel}</tspan>
            <tspan className={styles.full}>{location.label}</tspan>
          </>
        ) : (
          location.label
        )}
      </text>
    </g>
  );
}

function LocationList() {
  return (
    <div className="grid grid-cols-2 gap-6 @2xl:grid-cols-1">
      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Pakistan
        </h3>
        <ul className="space-y-2 text-sm leading-5">
          {pakistanRegions.map((region) => {
            const cities = citiesIn(region.id);

            return (
              <li key={region.id} className="flex gap-2.5">
                <span
                  aria-hidden
                  className="mt-1.5 size-2 shrink-0 bg-primary"
                />
                <span>
                  {region.label}
                  {cities.length > 0 ? (
                    <span className="block text-xs text-muted-foreground">
                      {cities.map((city) => city.label).join(", ")}
                    </span>
                  ) : null}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Abroad
        </h3>
        <ul className="space-y-2 text-sm leading-5">
          {abroad.map((country) => (
            <li key={country.id} className="flex gap-2.5">
              <span aria-hidden className="mt-1.5 size-2 shrink-0 bg-primary" />
              {country.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * Map of the regions and countries where UNICON has delivered projects.
 *
 * Inline SVG from pre-projected Natural Earth paths, so there are no tiles or
 * map libraries to load. Markers drop in once the map is in view; under
 * reduced motion everything is static. The location list beside the map
 * carries the same information as text.
 */
export function ProjectLocationsMap({ className }: { className?: string }) {
  return (
    // Container queries match ancestors only, so the outer element is the
    // container and the inner grid switches to map-beside-list on wide sections.
    <div className={cn("@container", className)}>
      <div className="grid items-start gap-8 @2xl:grid-cols-[minmax(0,1fr)_13rem]">
        <ProjectLocationsMapReveal
          className={cn(
            styles.map,
            "mx-auto w-full max-w-[640px] border border-border/70 bg-background",
          )}
        >
          <svg
            viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
            role="img"
            aria-label="Map of UNICON project locations: Punjab, Sindh, Khyber Pakhtunkhwa, Balochistan, former FATA, Azad Jammu & Kashmir and Gilgit-Baltistan in Pakistan, and Afghanistan, Oman and Sri Lanka abroad."
            className="block h-auto w-full"
          >
            <path
              d={mapPaths.neighbours}
              className="fill-foreground/6 stroke-background"
              strokeWidth={1.25}
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={mapPaths.abroad}
              className="fill-primary/15 stroke-primary/45"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={mapPaths.pakistan}
              className="fill-primary/25 stroke-primary"
              strokeWidth={1.25}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={mapPaths.regionLines}
              className="fill-none stroke-primary/55"
              strokeWidth={1}
              strokeDasharray="5 4"
              vectorEffect="non-scaling-stroke"
            />
            {mapLocations.map((location, index) => (
              <Marker key={location.id} location={location} index={index} />
            ))}
          </svg>
        </ProjectLocationsMapReveal>
        <LocationList />
      </div>
    </div>
  );
}
