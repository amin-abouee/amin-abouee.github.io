/* eslint-disable @next/next/no-img-element */
"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Markdown from "react-markdown";

function ProjectImage({
  src,
  alt,
  darkSrc,
}: {
  src: string;
  alt: string;
  darkSrc?: string;
}) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return <div className="w-full h-48 bg-muted" />;
  }

  return (
    <div className="flex h-48 w-full items-center justify-center bg-white dark:bg-black">
      <img
        src={src}
        alt={alt}
        className={`h-full w-full object-contain ${darkSrc ? "dark:hidden" : ""}`}
        onError={() => setImageError(true)}
      />
      {darkSrc ? (
        <img
          src={darkSrc}
          alt={alt}
          className="hidden h-full w-full object-contain dark:block"
          onError={() => setImageError(true)}
        />
      ) : null}
    </div>
  );
}

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  image?: string;
  imageDark?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  link,
  image,
  imageDark,
  video,
  links,
  className,
}: Props) {
  const isInternal = href?.startsWith("/");
  return (
    <div
      className={cn(
        "group/card flex flex-col h-full border border-border/80 bg-card/40 rounded-xl overflow-hidden hover:border-foreground/25 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200",
        className
      )}
    >
      <div className="relative shrink-0">
        <Link
          href={href || "#"}
          {...(isInternal ? {} : { target: "_blank", rel: "noopener noreferrer" })}
          className="block"
        >
          {video ? (
            <video
              src={video}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-48 object-cover"
            />
          ) : image ? (
            <ProjectImage src={image} alt={title} darkSrc={imageDark} />
          ) : (
            <div className="w-full h-48 bg-muted" />
          )}
        </Link>
        {links && links.length > 0 && (
          <div className="absolute top-2 right-2 flex flex-wrap gap-2">
            {links.map((link, idx) => (
              <Link
                href={link.href}
                key={idx}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                <Badge
                  className="flex items-center gap-1.5 text-xs bg-background/85 backdrop-blur-md text-foreground border border-border hover:bg-background"
                  variant="secondary"
                >
                  {link.icon}
                  {link.type}
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <Link
              href={href || "#"}
              {...(isInternal ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              className="font-semibold hover:text-amber-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm w-fit"
            >
              <h3>{title}</h3>
            </Link>
            <time className="font-mono text-[11px] text-muted-foreground">{dates}</time>
          </div>
          <Link
            href={href || "#"}
            {...(isInternal ? {} : { target: "_blank", rel: "noopener noreferrer" })}
            className="text-muted-foreground group-hover/card:text-foreground group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            aria-label={`Open ${title}`}
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="text-xs flex-1 prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
          <Markdown>{description}</Markdown>
        </div>
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-auto">
            {tags.map((tag) => (
              <Badge
                key={tag}
                className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                variant="outline"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
