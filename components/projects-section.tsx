import { getRepos, GitHubRepo } from "@/lib/github";
import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/lib/i18n";

interface ProjectsSectionProps {
    dict: Dictionary["projects"];
    locale: string;
}

const ProjectsSection = async ({ dict, locale }: ProjectsSectionProps) => {
    const projects: GitHubRepo[] = await getRepos();
    return (
        <section id="projects" className="py-32 px-6">
            <div className="max-w-5xl mx-auto">
                <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-16 font-medium">
                    {dict.label}
                </p>

                <div className="grid md:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <Link
                            key={project.id}
                            href={`/${locale}/projects/${project.name}`}
                            className="group cursor-pointer block"
                        >
                            <div className="aspect-[2/1] bg-accent mb-6 overflow-hidden">
                                {project.openGraphImageUrl ? (
                                    <Image
                                        src={project.openGraphImageUrl}
                                        alt={`Preview de ${project.name}`}
                                        width={1200}
                                        height={600}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-accent group-hover:bg-muted transition-colors duration-500 flex items-center justify-center">
                                        <span className="text-6xl font-bold text-muted-foreground/20">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                    </div>
                                )}
                            </div>
                            <h3 className="text-base font-semibold tracking-tight text-foreground mb-2">
                                {project.name}
                            </h3>
                            <p className="text-sm text-muted-foreground font-light leading-relaxed">
                                {project.description}
                            </p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;
