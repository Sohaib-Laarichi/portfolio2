"use client"

import { useLanguage } from "@/hooks/use-language"
import { projectsContent } from "@/lib/content"
import SectionTitle from "./section-title"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { motion } from "framer-motion"
import AnimatedIcon from "./animated-icon"
import { TechIcons } from "./icons/tech-icons"
import GitHubRepos from "./github-repos"

export default function Projects() {
  const { lang } = useLanguage()
  const content = projectsContent[lang]
  const { ref, isVisible } = useScrollReveal()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  }

  const projectCardHover = {
    scale: 1.03,
    y: -4,
    boxShadow: "0 12px 24px rgba(6, 182, 212, 0.12)",
    borderColor: "rgba(6, 182, 212, 0.5)",
    transition: { duration: 0.25, ease: "easeOut" },
  }

  const techTagVariants = {
    hidden: { opacity: 0, scale: 0.85 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.25, ease: "easeOut" } },
    hover: { scale: 1.05, transition: { duration: 0.2, ease: "easeOut" } },
  }

  return (
    <section className="max-w-6xl mx-auto px-6 py-16 border-t border-border" ref={ref}>
      <SectionTitle>{content.title}</SectionTitle>

      {/* Projets GitHub dynamiques */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mb-12"
      >
        <GitHubRepos />
      </motion.div>

      {/* Séparateur */}
      <motion.div
        className="relative my-12"
        initial={{ opacity: 0 }}
        animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.8 }}
      >
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-4 text-muted-foreground">
            {content.title.includes('Académiques') ? 'Projets Sélectionnés' : 'Featured Projects'}
          </span>
        </div>
      </motion.div>

      {/* Projets académiques sélectionnés */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        variants={containerVariants}
      >
        {content.projects.map((project, i) => (
          <motion.div
            key={i}
            className="p-6 rounded-lg border border-border hover:border-primary/50 transition-all group relative overflow-hidden"
            variants={cardVariants}
            whileHover={projectCardHover}
          >
            {/* Animated background on hover */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100"
              transition={{ duration: 0.25, ease: "easeOut" }}
            />

            <div className="relative z-10">
              <div className="flex items-start gap-3 mb-2">
                <AnimatedIcon animation="rotate" delay={i * 0.1} hoverScale={1.15}>
                  {TechIcons.frontend}
                </AnimatedIcon>
                <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">{project.name}</h3>
              </div>

              <p className="text-sm text-muted-foreground mb-4 group-hover:text-foreground/80 transition-colors">
                {project.description}
              </p>

              <motion.div
                className="flex flex-wrap gap-2"
                initial="hidden"
                animate={isVisible ? "visible" : "hidden"}
                variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
              >
                {project.stack.map((tech, j) => (
                  <motion.span
                    key={j}
                    className="text-xs px-2 py-1 rounded bg-primary/10 text-primary hover:shadow-md transition-all"
                    variants={techTagVariants}
                    whileHover="hover"
                  >
                    {tech}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
