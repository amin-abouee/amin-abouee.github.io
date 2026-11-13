/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DATA } from "@/data/resume";
import Link from "next/link";
import Markdown from "react-markdown";
import ContactSection from "@/components/section/contact-section";
import PublicationsSection from "@/components/section/publications-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import { ArrowUpRight } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-16 relative">
      <section id="hero">
        <div className="mx-auto w-full space-y-6">
          <div className="gap-6 flex flex-col md:flex-row md:items-center justify-between">
            <div className="gap-3 flex flex-col order-2 md:order-1">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
                yOffset={8}
                text={`I am ${DATA.name}`}
              />
              <BlurFadeText
                className="text-muted-foreground max-w-[580px] text-base md:text-lg leading-relaxed"
                delay={BLUR_FADE_DELAY * 1.5}
                text={DATA.description}
              />
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2 shrink-0">
              <Avatar className="size-24 md:size-32 border border-border rounded-full shadow-lg ring-4 ring-muted/60">
                <AvatarImage
                  alt={DATA.name}
                  src={DATA.avatarUrl}
                  className="object-cover object-top"
                />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
        </div>
      </section>
      <section id="about">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h2 className="text-xl font-bold tracking-tight">About</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="prose max-w-prose text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <Markdown>
                {DATA.summary}
              </Markdown>
            </div>
          </BlurFade>
        </div>
      </section>
      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-5">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold tracking-tight">Work Experience</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <WorkSection />
          </BlurFade>
        </div>
      </section>
      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-5">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl font-bold tracking-tight">Education</h2>
          </BlurFade>
          <div className="flex flex-col gap-3">
            {DATA.education.map((education, index) => (
              <BlurFade
                key={education.school}
                delay={BLUR_FADE_DELAY * 8 + index * 0.05}
              >
                <Link
                  href={education.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-x-3 justify-between group rounded-xl border border-transparent hover:border-border/80 hover:bg-card/50 p-2.5 -mx-2.5 transition-colors"
                >
                  <div className="flex items-center gap-x-3 flex-1 min-w-0">
                    {education.logoUrl ? (
                      <img
                        src={education.logoUrl}
                        alt={education.school}
                        className="size-9 md:size-10 p-1 border rounded-full shadow-xs ring-2 ring-border/50 overflow-hidden object-contain flex-none bg-background"
                      />
                    ) : (
                      <div className="size-9 md:size-10 p-1 border rounded-full shadow-xs ring-2 ring-border/50 bg-muted flex-none" />
                    )}
                    <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                      <div className="font-semibold leading-snug flex items-center gap-1.5">
                        <span className="truncate">{education.school}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" aria-hidden />
                      </div>
                      <div className="font-sans text-sm text-muted-foreground">
                        {education.degree}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 font-mono text-xs tabular-nums text-muted-foreground text-right flex-none">
                    <span>
                      {education.start} – {education.end}
                    </span>
                  </div>
                </Link>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-5">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="text-xl font-bold tracking-tight">Skills</h2>
          </BlurFade>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {DATA.skills.map((group, groupIndex) => (
              <div key={group.category} className="flex flex-col gap-2.5 rounded-xl border border-border/60 bg-card/30 p-4">
                <BlurFade delay={BLUR_FADE_DELAY * 10 + groupIndex * 0.05}>
                  <h3 className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    {group.category}
                  </h3>
                </BlurFade>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item, id) => (
                    <BlurFade
                      key={item}
                      delay={BLUR_FADE_DELAY * 10 + groupIndex * 0.05 + id * 0.02}
                    >
                      <div className="border bg-background/80 border-border hover:border-foreground/30 rounded-lg h-7 w-fit px-2.5 flex items-center transition-colors">
                        <span className="text-foreground text-xs font-medium">{item}</span>
                      </div>
                    </BlurFade>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="projects">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <ProjectsSection />
        </BlurFade>
      </section>
      <section id="publications">
        <BlurFade delay={BLUR_FADE_DELAY * 13}>
          <PublicationsSection />
        </BlurFade>
      </section>
      <section id="contact">
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <ContactSection />
        </BlurFade>
      </section>
    </main>
  );
}
