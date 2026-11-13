/* eslint-disable @next/next/no-img-element */
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { DATA } from "@/data/resume";
import { Timeline, TimelineItem, TimelineConnectItem } from "@/components/timeline";

export default function PublicationsSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-6 w-full overflow-hidden">
      <div className="flex flex-col gap-y-2">
        <h2 className="text-xl font-bold tracking-tight">Research &amp; Publications</h2>
        <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
          My research lives where geometry meets learning: vision-based odometry
          and open, multidisciplinary datasets for understanding the world from sensors.
        </p>
      </div>
      <Timeline>
          {DATA.publications.map((publication) => (
            <TimelineItem
              key={publication.title}
              className="w-full flex items-start justify-between gap-10"
            >
              <TimelineConnectItem className="flex items-start justify-center">
                {publication.image ? (
                  <img
                    src={publication.image}
                    alt={publication.title}
                    className="size-10 bg-card z-10 shrink-0 overflow-hidden p-1 border rounded-full shadow ring-2 ring-border object-contain flex-none"
                  />
                ) : (
                  <div className="size-10 bg-card z-10 shrink-0 overflow-hidden p-1 border rounded-full shadow ring-2 ring-border flex-none" />
                )}
              </TimelineConnectItem>
              <div className="flex flex-1 flex-col justify-start gap-2 min-w-0">
                {publication.dates && (
                  <time className="text-xs text-muted-foreground">{publication.dates}</time>
                )}
                {publication.title && (
                  <h3 className="font-semibold leading-none">{publication.title}</h3>
                )}
                {publication.location && (
                  <p className="text-sm text-muted-foreground">{publication.location}</p>
                )}
                {publication.description && (
                  <p className="text-sm text-muted-foreground leading-relaxed wrap-break-word">
                    {publication.description}
                  </p>
                )}
                {publication.links && publication.links.length > 0 && (
                  <div className="mt-1 flex flex-row flex-wrap items-start gap-2">
                    {publication.links.map((link, idx) => (
                      <Link
                        href={link.href}
                        key={idx}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Badge className="flex items-center gap-1.5 text-xs bg-primary text-primary-foreground">
                          {link.icon}
                          {link.title}
                        </Badge>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </TimelineItem>
          ))}
        </Timeline>
    </div>
  );
}
