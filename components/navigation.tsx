"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import type { Dictionary, Locale } from "@/lib/i18n"

interface NavigationProps {
  dict: Dictionary["navigation"]
  locale: Locale
}

export function Navigation({ dict, locale }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const navLinks = [
    { label: dict.about, href: `/${locale}#about` },
    { label: dict.projects, href: `/${locale}#projects` },
    { label: dict.contact, href: `/${locale}#contact` },
  ]

  const otherLocale = locale === "en" ? "es" : "en"
  const switchHref = pathname.replace(`/${locale}`, `/${otherLocale}`)

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
        <div className="flex items-center justify-between px-6 md:px-12 py-6">
          <a
            href={`/${locale}`}
            className="font-display text-sm md:text-base font-medium tracking-tight text-primary-foreground"
          >
            {"</claudiapalazón>"}
          </a>
          <div className="flex items-center gap-6">
            <a
              href={switchHref}
              className="font-display text-xs font-medium text-primary-foreground/70 tracking-widest uppercase hover:text-primary-foreground transition-colors"
              aria-label={`Switch to ${otherLocale.toUpperCase()}`}
            >
              {otherLocale.toUpperCase()}
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="font-display text-sm md:text-base font-medium text-primary-foreground tracking-tight cursor-pointer"
              aria-label={isOpen ? dict.close : dict.menu}
            >
              {isOpen ? dict.close : dict.menu}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-foreground text-primary-foreground"
          >
            <div className="flex flex-col justify-between h-full px-6 md:px-12 pt-24 pb-12">
              <nav className="flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.3 + i * 0.08,
                      ease: [0.76, 0, 0.24, 1],
                    }}
                    className="font-display text-5xl md:text-7xl lg:text-8xl font-medium hover:opacity-60 transition-opacity duration-300 leading-tight"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="flex flex-col md:flex-row md:items-end md:justify-between gap-8"
              >
                <div className="flex flex-col gap-1 text-sm text-primary-foreground/60">
                  <span>Madrid, Spain</span>
                  <a
                    href="mailto:hola@claudiapalazon.com"   
                    className="hover:text-primary-foreground transition-colors"
                  >
                    hola@claudiapalazon.com
                  </a>
                </div>
                <div className="flex gap-6 text-sm text-primary-foreground/60">
                  <a
                    href="https://github.com/claudiapalazon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary-foreground transition-colors"
                  >
                    Github
                  </a>
                  <a
                    href="https://linkedin.com/in/claudiapalazon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary-foreground transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
