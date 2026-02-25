"use client"

import { motion } from "framer-motion"
import { ArrowLeft } from "lucide-react"
import type { Dictionary } from "@/lib/i18n"

interface FloatingHeaderProps {
  name: string
  repoUrl?: string
  backHref?: string
  dict: Dictionary["project"]
}

export function FloatingHeader({ name, repoUrl = "#", backHref = "/", dict }: FloatingHeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-5 sm:px-10"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <motion.a
          href={backHref}
          whileHover={{ x: -3 }}
          className="flex items-center gap-2 text-sm tracking-wide text-foreground/70 transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="hidden sm:inline font-medium">{dict.back}</span>
        </motion.a>
        <span className="text-sm font-medium tracking-wide text-foreground/70">
          {name}
        </span>
        <motion.a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="text-sm font-medium tracking-wide text-foreground/70 transition-colors hover:text-foreground"
        >
          {dict.source}
        </motion.a>
      </div>
    </motion.header>
  )
}
