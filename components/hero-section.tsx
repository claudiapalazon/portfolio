"use client";

import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ArrowDown } from "lucide-react";
import { ActionButton } from "@/components/ui/action-button";
import type { Dictionary } from "@/lib/i18n";

interface HeroSectionProps {
    dict: Dictionary["hero"];
}

const HeroSection = ({ dict }: HeroSectionProps) => {
    const [mounted, setMounted] = useState(false);
  
    useEffect(() => {
        setMounted(true);
    }, []);

    const { scrollYProgress } = useScroll({
        offset: ["start start", "end start"]
    });
  
    const xLeft = useTransform(scrollYProgress, [0, 0.3], [0, -300]);
    const xRight = useTransform(scrollYProgress, [0, 0.3], [0, 300]);

    return (
        <section className="min-h-screen flex flex-col items-center justify-center px-6 relative">
            <div className="text-center max-w-4xl">
                <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-8 font-medium">
                    {dict.badge.replace("{year}", new Date().getFullYear().toString())}
                </p>
                <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-[0.9] text-foreground">
                {mounted ? (
                    <>
                        <motion.span
                            className="block"
                            initial={{ x: -300, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            style={{ x: xLeft }}
                        >
                            FRONTEND
                        </motion.span>
                        <motion.span
                            className="block"
                            initial={{ x: 300, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            style={{ x: xRight }}
                        >
                            DEVELOPER
                        </motion.span>
                    </>
                ) : (
                    <>
                        <span className="block opacity-0">FRONTEND</span>
                        <span className="block opacity-0">DEVELOPER</span>
                    </>
                )}
                </h1>
                <p className="mt-8 text-lg sm:text-xl text-muted-foreground font-light tracking-wide">
                    Claudia Palazón
                </p>
                <ActionButton
                    href="#about"
                    icon={<ArrowDown className="w-3.5 h-3.5" />}
                    iconPosition="end"
                    variant="outline"
                    className="mt-16"
                >
                    {dict.explore}
                </ActionButton>
            </div>

            <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
                <div className="w-px h-16 bg-foreground/10" />
            </div>
        </section>
    );
};

export default HeroSection;
