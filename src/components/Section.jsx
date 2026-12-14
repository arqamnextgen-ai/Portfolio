import { motion } from "framer-motion"
import { cn } from "../lib/utils"

export default function Section({
  id,
  title,
  subtitle,
  className,
  children,
  bordered = true,
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 md:py-28 px-5 sm:px-8 scroll-mt-20",
        bordered && "border-t border-border",
        className
      )}
    >
      <div className="max-w-6xl mx-auto">
        {(title || subtitle) && (
          <motion.header
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-12 md:mb-16 grid lg:grid-cols-12 gap-4 lg:gap-8 items-end"
          >
            {title && (
              <div className="lg:col-span-6">
                <h2 className="font-display text-3xl sm:text-4xl md:text-[2.625rem] font-bold tracking-[-0.03em] leading-[1.1] text-foreground">
                  {title}
                </h2>
              </div>
            )}
            {subtitle && (
              <div className="lg:col-span-6">
                <p className="text-base sm:text-[1.0625rem] text-muted-foreground leading-relaxed max-w-xl">
                  {subtitle}
                </p>
              </div>
            )}
          </motion.header>
        )}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  )
}
