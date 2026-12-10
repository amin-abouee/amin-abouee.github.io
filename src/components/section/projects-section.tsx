import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";

const BLUR_FADE_DELAY = 0.04;

export default function ProjectsSection() {
    return (
        <div className="flex min-h-0 flex-col gap-y-6">
            <div className="flex flex-col gap-y-2">
                <h2 className="text-xl font-bold tracking-tight">Open-source Projects</h2>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                    The APEX ecosystem — Rust tools for robot state estimation, from
                    factor-graph solvers to sensor models and data pipelines.
                </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 auto-rows-fr">
                    {DATA.projects.map((project, id) => (
                        <BlurFade
                            key={project.title}
                            delay={BLUR_FADE_DELAY * 12 + id * 0.05}
                            className="h-full"
                        >
                            <ProjectCard
                                href={project.href}
                                key={project.title}
                                title={project.title}
                                description={project.description}
                                dates={project.dates}
                                tags={project.technologies}
                                image={project.image}
                                imageDark={project.imageDark}
                                video={project.video}
                                links={project.links}
                            />
                        </BlurFade>
                    ))}
                </div>
            </div>
    );
}

