import { Download } from "lucide-react";
import { ActionButton } from "@/components/ui/action-button";
import type { Dictionary, Locale } from "@/lib/i18n";

interface AboutSectionProps {
    dict: Dictionary["about"];
    locale: Locale;
}

const AboutSection = ({ dict, locale }: AboutSectionProps) => {
    const cvHref = `/claudiapalazon-${locale}.pdf`;
    return (
        <section id="about" className="py-32 px-6">
            <div className="max-w-5xl mx-auto">
                <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-16 font-medium">
                    {dict.label}
                </p>

                <div className="grid md:grid-cols-2 gap-16 md:gap-24">
                    <div>
                        <h2 className="text-2xl font-semibold mb-8 tracking-tight text-foreground">
                            {dict.title}
                        </h2>
                        <p className="text-muted-foreground leading-[1.9] text-base font-light">
                            {dict.bio1}
                        </p>
                        <p className="text-muted-foreground leading-[1.9] text-base font-light mt-6">
                            {dict.bio2}
                        </p>
                        <ActionButton
                            href={cvHref}
                            icon={<Download className="w-3.5 h-3.5" />}
                            iconPosition="start"
                            variant="outline"
                            download
                            className="mt-10"
                        >
                            {dict.downloadCv}
                        </ActionButton>
                    </div>

                    <div>
                        <h2 className="text-2xl font-semibold mb-8 tracking-tight text-foreground">
                            {dict.experienceTitle}
                        </h2>
                        <ul className="space-y-6">
                            {dict.experiences.map((exp, i) => (
                                <li key={i} className="group">
                                    <p className="text-xs text-muted-foreground tracking-wider uppercase mb-1 font-medium">
                                        {exp.year}
                                    </p>
                                    <p className="text-foreground font-medium">{exp.role}</p>
                                    <p className="text-muted-foreground text-sm font-light">{exp.company}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
