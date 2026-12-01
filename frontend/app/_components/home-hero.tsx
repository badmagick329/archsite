"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Carousel, CarouselSlide } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { type UniconImage } from "@/lib/unicon-images";

type HomeHeroProps = {
  slides: readonly UniconImage[];
  eyebrow: string;
  message: { accent: string; rest: string };
  cta: string;
};

export function HomeHero({ slides, eyebrow, message, cta }: HomeHeroProps) {
  return (
    <Carousel
      label="Featured UNICON work"
      className="border-b border-border/70"
      overlay={
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-3xl text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/85 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:text-sm">{eyebrow}</p>
            <h1 className="mt-5 font-heading text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-balance drop-shadow-[0_3px_18px_rgba(0,0,0,0.72)] sm:text-5xl lg:text-6xl">
              <span className="text-primary drop-shadow-[0_3px_18px_rgba(0,0,0,0.9)]">{message.accent}</span> {message.rest}
            </h1>
            <Button asChild size="lg" className="mt-8"><Link href="/projects">{cta}<ArrowUpRight className="size-4" /></Link></Button>
          </div>
        </div>
      }
    >
      {slides.map((slide, index) => (
        <CarouselSlide key={slide.src}>
          <div className="relative min-h-[34rem] sm:min-h-[42rem] lg:min-h-[46rem]">
            <Image src={slide.src} alt={slide.alt} fill preload={index === 0} loading={index === 0 ? undefined : "eager"} fetchPriority={index === 0 ? undefined : "low"} sizes="100vw" className="object-cover" style={{ objectPosition: slide.position }} />
            <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/58 to-black/10" />
          </div>
        </CarouselSlide>
      ))}
    </Carousel>
  );
}
