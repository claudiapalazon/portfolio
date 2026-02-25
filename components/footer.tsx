"use client";

import type { Dictionary } from "@/lib/i18n";

interface FooterProps {
    dict: Dictionary["footer"];
    navigation: Dictionary["navigation"];
}

const footerLinks = ["about", "projects", "contact"] as const;

const Footer = ({ dict, navigation }: FooterProps) => {
    return (
        <footer className="py-12 px-6 border-t border-foreground/5">
            <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-muted-foreground tracking-wider">
                    {dict.copyright.replace("{year}", new Date().getFullYear().toString())}
                </p>
                <nav className="flex gap-8">
                    {footerLinks.map((item) => (
                        <a
                            key={item}
                            href={`#${item}`}
                            className="text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium"
                        >
                            {navigation[item]}
                        </a>
                    ))}
                </nav>
            </div>
        </footer>
    );
};

export default Footer;
