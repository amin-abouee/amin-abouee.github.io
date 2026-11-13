/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DATA } from "@/data/resume";
import { ChevronDown } from "lucide-react";
import VideoGallery from "@/components/video-gallery";
import InlineVideo from "@/components/inline-video";

function LogoImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return (
      <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none" />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none"
      onError={() => setImageError(true)}
    />
  );
}

export default function WorkSection() {
  return (
    <Accordion
      type="single"
      collapsible
      className="w-full grid gap-3"
    >
      {DATA.work.map((work) => (
        <AccordionItem
          key={work.company}
          value={work.company}
          className="w-full border border-border/60 rounded-xl px-3.5 py-2.5 bg-card/30 hover:border-border transition-colors"
        >
          <AccordionTrigger className="hover:no-underline p-0 cursor-pointer transition-colors rounded-none group [&>svg.lucide-chevron-down-radix]:hidden">
            <div className="flex items-center gap-x-3 justify-between w-full text-left">
              <div className="flex items-center gap-x-3 flex-1 min-w-0">
                <LogoImage src={work.logoUrl} alt={work.company} />
                <div className="flex-1 min-w-0 gap-0.5 flex flex-col">
                  <div className="font-semibold leading-snug flex items-center gap-2">
                    <span className="truncate">{work.company}</span>
                  </div>
                  <div className="font-sans text-sm text-muted-foreground">
                    {work.title}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs tabular-nums text-muted-foreground text-right flex-none">
                <span className="hidden sm:inline">
                  {work.start} – {work.end ?? "Present"}
                </span>
                <ChevronDown
                  className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180"
                  aria-hidden
                />
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="p-0 pt-3 ml-11 md:ml-13 flex flex-col gap-3 text-xs sm:text-sm text-muted-foreground">
            <div className="font-mono text-[11px] text-muted-foreground/80 sm:hidden">
              {work.start} – {work.end ?? "Present"}
            </div>
            <p>{work.description}</p>
            {work.highlights.length > 0 && (
              <ul className="flex list-disc flex-col gap-3 pl-4 marker:text-muted-foreground">
                {work.highlights.map((highlight) => (
                  <li key={highlight.title}>
                    <h3 className="text-sm font-semibold">{highlight.title}</h3>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {highlight.description}
                    </p>
                    {highlight.src && (
                      <div className="mt-2">
                        <InlineVideo src={highlight.src} title={highlight.title} />
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
            {work.videos.length > 0 && <VideoGallery videos={work.videos} />}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

