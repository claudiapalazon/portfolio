"use client";

import { useState } from "react";
import { Github, Linkedin } from "lucide-react";
import { toast } from "sonner";
import { ActionButton } from "@/components/ui/action-button";
import type { Dictionary } from "@/lib/i18n";

interface ContactSectionProps {
    dict: Dictionary["contact"];
}

const ContactSection = ({ dict }: ContactSectionProps) => {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (isSubmitting) return;
        setIsSubmitting(true);
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
                toast.error(data.error ?? dict.error);
                return;
            }
            toast.success(dict.success);
            setFormData({ name: "", email: "", message: "" });
        } catch {
            toast.error(dict.error);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <section id="contact" className="py-32 px-6">
            <div className="max-w-5xl mx-auto">
                <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-16 font-medium">
                    {dict.label}
                </p>

                <div className="grid md:grid-cols-2 gap-16 md:gap-24">
                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div>
                            <label className="text-xs tracking-[0.15em] uppercase text-muted-foreground font-medium block mb-3">
                                {dict.nameLabel}
                            </label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full bg-transparent border-b border-foreground/15 pb-3 text-foreground text-sm focus:outline-none focus:border-foreground/40 transition-colors placeholder:text-muted-foreground/40"
                                placeholder={dict.namePlaceholder}
                            />
                        </div>
                        <div>
                            <label className="text-xs tracking-[0.15em] uppercase text-muted-foreground font-medium block mb-3">
                                {dict.emailLabel}
                            </label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full bg-transparent border-b border-foreground/15 pb-3 text-foreground text-sm focus:outline-none focus:border-foreground/40 transition-colors placeholder:text-muted-foreground/40"
                                placeholder={dict.emailPlaceholder}
                            />
                        </div>
                        <div>
                            <label className="text-xs tracking-[0.15em] uppercase text-muted-foreground font-medium block mb-3">
                                {dict.messageLabel}
                            </label>
                            <textarea
                                rows={4}
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                className="w-full bg-transparent border-b border-foreground/15 pb-3 text-foreground text-sm focus:outline-none focus:border-foreground/40 transition-colors resize-none placeholder:text-muted-foreground/40"
                                placeholder={dict.messagePlaceholder}
                            />
                        </div>
                        <ActionButton
                            as="button"
                            type="submit"
                            disabled={isSubmitting}
                            variant="outline"
                        >
                            {isSubmitting ? dict.sending : dict.send}
                        </ActionButton>
                    </form>

                    <div className="flex flex-col justify-between">
                        <div>
                            <h3 className="text-2xl font-semibold tracking-tight text-foreground mb-4">
                                {dict.heading}
                            </h3>
                            <p className="text-muted-foreground font-light leading-[1.9]">
                                {dict.description}
                            </p>
                        </div>

                        <div className="flex gap-6 mt-12">
                            <a
                                href="https://github.com/claudiapalazon"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-foreground transition-colors duration-300"
                                aria-label="GitHub"
                            >
                                <Github className="w-5 h-5" />
                            </a>
                            <a
                                href="https://linkedin.com/in/claudiapalazon"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-foreground transition-colors duration-300"
                                aria-label="LinkedIn"
                            >
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
