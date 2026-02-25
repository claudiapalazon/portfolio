import { GitHubLanguages } from "@/lib/github";

export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  SCSS: "#c6538c",
  Vue: "#41b883",
  Svelte: "#ff3e00",
  Go: "#00ADD8",
  Rust: "#dea584",
  Java: "#b07219",
  "C#": "#178600",
  "C++": "#f34b7d",
  C: "#555555",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Shell: "#89e051",
  Kotlin: "#A97BFF",
  Swift: "#F05138",
  Dart: "#00B4AB",
};

export function LanguageBar({ languages, title }: { languages: GitHubLanguages; title: string }) {
  const total = Object.values(languages).reduce((sum, bytes) => sum + bytes, 0);
  if (total === 0) return null;

  const entries = Object.entries(languages).sort(([, a], [, b]) => b - a);

  return (
    <div className="mt-6">
      <h2 className="text-sm font-medium text-foreground mb-3">{title}</h2>

      <div className="flex h-2 w-full overflow-hidden rounded-full gap-0.5">
        {entries.map(([lang, bytes]) => {
          const pct = (bytes / total) * 100;
          const color = LANGUAGE_COLORS[lang] ?? "#8b8b8b";
          return (
            <div
              key={lang}
              style={{ width: `${pct}%`, backgroundColor: color }}
              title={`${lang}: ${pct.toFixed(1)}%`}
            />
          );
        })}
      </div>

      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
        {entries.map(([lang, bytes]) => {
          const pct = (bytes / total) * 100;
          const color = LANGUAGE_COLORS[lang] ?? "#8b8b8b";
          return (
            <li key={lang} className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: color }}
              />
              <span className="font-medium text-foreground">{lang}</span>
              <span>{pct.toFixed(1)}%</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
