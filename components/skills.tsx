"use client"

import { useLanguage } from "@/hooks/use-language"
import { skillsContent } from "@/lib/content"
import SectionTitle from "./section-title"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { motion } from "framer-motion"
import { AnimatedTechIcons } from "./icons/animated-tech-icons"
import AnimatedIcon from "./animated-icon"
import { skillIconMap } from "./icons/animated-tech-icons"
import type { ReactNode } from "react"

export default function Skills() {
  const { lang } = useLanguage()
  const content = skillsContent[lang]
  const { ref, isVisible } = useScrollReveal()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
        duration: 0.6,
        ease: "easeOut"
      },
    },
  }

  const categoryVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94] // Cubic bezier pour une animation fluide
      }
    },
  }

  const skillTagVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.7,
      y: 15
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: { 
        duration: 0.4,
        ease: "easeOut"
      }
    },
    hover: { 
      scale: 1.08,
      y: -3,
      transition: { 
        duration: 0.2,
        ease: "easeInOut"
      }
    },
  }

  const iconMap: Record<string, ReactNode> = {
    Frontend: AnimatedTechIcons.frontend,
    Backend: AnimatedTechIcons.backend,
    Databases: AnimatedTechIcons.database,
    "Cloud & Tools": AnimatedTechIcons.cloud,
    "DevOps & Security": AnimatedTechIcons.security,
    Methodologies: AnimatedTechIcons.methodology,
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
        {content.categories.map((category, i) => (
          <motion.div key={i} variants={categoryVariants}>
            <motion.div 
              className="flex items-center gap-3 mb-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
            >
              <motion.div
                className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ 
                  delay: i * 0.1 + 0.2, 
                  duration: 0.6,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
                whileHover={{ 
                  scale: 1.1,
                  rotate: 5,
                  backgroundColor: "rgba(var(--primary), 0.2)",
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.95 }}
              >
                {iconMap[category.name] || AnimatedTechIcons.methodology}
              </motion.div>
              <motion.h3 
                className="font-bold text-foreground text-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: (i * 0.1) + 0.2, duration: 0.4 }}
              >
                {category.name}
              </motion.h3>
            </motion.div>

            <motion.p 
              className="text-sm text-muted-foreground mb-6 leading-relaxed"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: (i * 0.1) + 0.3, duration: 0.4 }}
            >
              {category.description}
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-3"
              initial="hidden"
              animate={isVisible ? "visible" : "hidden"}
              variants={{ 
                visible: { 
                  transition: { 
                    staggerChildren: 0.08,
                    delayChildren: (i * 0.1) + 0.4
                  }
                }
              }}
            >
              {category.skills.map((skill, j) => (
                <motion.div
                  key={j}
                  className="flex flex-col items-center group"
                  variants={skillTagVariants}
                  whileHover="hover"
                  whileTap={{ scale: 0.95 }}
                >
                  {skillIconMap[skill] ? (
                    <motion.div 
                      className="flex flex-col items-center gap-1"
                      whileHover={{
                        y: -2,
                        transition: { duration: 0.2 }
                      }}
                    >
                      {skillIconMap[skill]}
                    </motion.div>
                  ) : (
                    <motion.span
                      className="px-4 py-2 rounded-full text-sm bg-secondary/80 text-secondary-foreground hover:bg-primary/20 transition-all duration-300 backdrop-blur-sm border border-border/50 shadow-sm group-hover:shadow-md"
                      whileHover={{ 
                        scale: 1.05,
                        y: -2,
                        backgroundColor: "rgba(var(--primary), 0.1)",
                        borderColor: "rgba(var(--primary), 0.3)"
                      }}
                    >
                      {skill}
                    </motion.span>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
