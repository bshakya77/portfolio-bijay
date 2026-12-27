'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { personalInfo } from '@/app/data/portfolio-data'

export function AboutSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="about" className="relative py-20 lg:py-24 bg-muted/30">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-medium text-primary mb-2 tracking-wide uppercase">About Me</p>
          <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight mb-3">
            Research at the Intersection of AI & Vision
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="justify-self-center"
          >
            <Image
              src="/profile.png"
              alt="Portrait of Bijay Shakya"
              width={768}
              height={768}
              className="h-48 w-48 md:h-64 md:w-64 rounded-full object-cover ring-2 ring-primary/40"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-card rounded-xl p-7 shadow-md border border-border/50 min-h-[290px] flex flex-col justify-center"
          >
            <p className="text-sm font-medium text-primary mb-3 tracking-wide uppercase">About Me</p>
            <p className="text-base text-muted-foreground leading-relaxed">
              {personalInfo?.description ?? ''}
            </p>
            <p className="mt-6 mb-2 text-sm font-medium">Research Areas:</p>
            <div className="grid grid-cols-2 gap-2">
              {['Deep Learning', 'Computer Vision', 'Object Detection', 'Federated Learning'].map((area) => (
                <span key={area} className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium text-center">
                  {area}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
