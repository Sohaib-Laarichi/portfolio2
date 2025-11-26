"use client"

import { useLanguage } from "@/hooks/use-language"
import { experienceContent } from "@/lib/content"
import SectionTitle from "./section-title"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { motion } from "framer-motion"
import AnimatedIcon from "./animated-icon"
import { TechIcons } from "./icons/tech-icons"

export default function Experience() {
  const { lang } = useLanguage()
  const content = experienceContent[lang]
  const { ref, isVisible } = useScrollReveal()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, x: -16 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
    hover: {
      x: 4,
      y: -4,
      boxShadow: "0 8px 16px rgba(6, 182, 212, 0.08)",
      transition: { duration: 0.25, ease: "easeOut" },
    },
  }

  const techTagVariants = {
    hidden: { opacity: 0, scale: 0.85 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.25, ease: "easeOut" } },
    hover: { scale: 1.05, transition: { duration: 0.2, ease: "easeOut" } },
  }

  return (
    <section className="max-w-4xl mx-auto px-6 py-16 border-t border-border" ref={ref}>
      <SectionTitle>{content.title}</SectionTitle>

      <motion.div
        className="space-y-8"
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        variants={containerVariants}
      >
        {content.experiences.map((exp, i) => (
          <motion.div
            key={i}
            className="pb-8 border-b border-border last:border-b-0 group"
            variants={cardVariants}
            whileHover="hover"
          >
            <div className="flex items-start gap-3 mb-2">
              <AnimatedIcon animation="float" delay={i * 0.1}>
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  {TechIcons.backend}
                </div>
              </AnimatedIcon>

              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-foreground">{exp.position}</h3>
                  <motion.span
                    className="text-sm text-muted-foreground"
                    initial={{ opacity: 0.7 }}
                    whileHover={{ opacity: 1 }}
                  >
                    {exp.duration}
                  </motion.span>
                </div>
              </div>
            </div>

            <p className="text-primary mb-3 ml-13">{exp.company}</p>
            <p className="text-foreground mb-4 ml-13">{exp.description}</p>

            <div className="space-y-2 ml-13">
              {exp.tasks && (
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-2">
                    {lang === "fr" ? "Missions" : "Tasks"}:
                  </p>
                  <motion.ul
                    className="text-sm text-muted-foreground space-y-1"
                    initial="hidden"
                    animate={isVisible ? "visible" : "hidden"}
                    variants={{ visible: { transition: { staggerChildren: 0.04 } } }}
                  >
                    {exp.tasks.map((task, j) => (
                      <motion.li
                        key={j}
                        className="ml-4 opacity-0"
                        initial={{ opacity: 0, x: -8 }}
                        animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
                        transition={{ delay: j * 0.04 + 0.2, duration: 0.25, ease: "easeOut" }}
                      >
                        • {task}
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>
              )}
            </div>

            <motion.div
              className="flex flex-wrap gap-2 mt-4 ml-13"
              initial="hidden"
              animate={isVisible ? "visible" : "hidden"}
              variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
            >
              {exp.stack.map((tech, j) => (
                <motion.span
                  key={j}
                  className="text-xs px-2 py-1 rounded bg-primary/10 text-primary hover:shadow-lg transition-all"
                  variants={techTagVariants}
                  whileHover="hover"
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
