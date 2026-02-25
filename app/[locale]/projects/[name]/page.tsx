import { getRepo, getRepoLanguages, GitHubRepo } from "@/lib/github";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FloatingHeader } from "@/components/project-header";
import { LanguageBar } from "@/components/language-bar";
import { Github, ExternalLink } from "lucide-react";
import { ActionButton } from "@/components/ui/action-button";
import { getDictionary, locales, defaultLocale, type Locale } from "@/lib/i18n";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ name: string; locale: string }>;
}) {
  let project: GitHubRepo | null = null;
  const { name, locale: rawLocale } = await params;
  const locale: Locale = (locales as string[]).includes(rawLocale)
    ? (rawLocale as Locale)
    : defaultLocale;
  const dict = await getDictionary(locale);

  try {
    project = await getRepo(name);
  } catch {
    notFound();
  }

  if (!project) notFound();

  const languages = await getRepoLanguages(name);
  const ogImageUrl =
    project.openGraphImageUrl ??
    `https://opengraph.githubassets.com/1/claudiapalazon/${name}`;

  return (
    <>
      <FloatingHeader
        name={project.name}
        repoUrl={project.html_url}
        backHref={`/${locale}`}
        dict={dict.project}
      />
      <main className="min-h-screen bg-background px-6 py-24">
        <div className="max-w-3xl mx-auto">
          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-foreground">
            {project.name}
          </h1>

          {project.description && (
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              {project.description}
            </p>
          )}

          {Object.keys(languages).length > 0 && (
            <LanguageBar languages={languages} title={dict.languageBar.title} />
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            {project.homepage && (
              <ActionButton
                href={project.homepage}
                target="_blank"
                rel="noreferrer"
                icon={<ExternalLink className="w-3.5 h-3.5" />}
                variant="solid"
              >
                {dict.project.demo}
              </ActionButton>
            )}
            <ActionButton
              href={project.html_url}
              target="_blank"
              rel="noreferrer"
              icon={<Github className="w-3.5 h-3.5" />}
              variant="outline"
            >
              {dict.project.code}
            </ActionButton>
          </div>

          <div className="mt-8 overflow-hidden rounded-xl border border-border">
            <Image
              src={ogImageUrl}
              alt={`Preview de ${project.name}`}
              width={1200}
              height={630}
              className="w-full object-cover"
              priority
            />
          </div>

          {project.topics && project.topics.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {project.topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  {topic}
                </span>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
