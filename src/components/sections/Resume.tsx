import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Download } from 'lucide-react';
import { portfolioData, resolveAsset } from '../../data/portfolio';

export const Resume: React.FC = () => {
  const { resume } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="resume"
      className="relative bg-[#a2a98b] text-white py-16 sm:py-20 md:py-28 px-5 sm:px-8 overflow-hidden"
    >
      <div className="max-w-3xl mx-auto text-center">

        {/* Heading */}
        <motion.h2
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-white tracking-tight mb-4"
        >
          {resume.heading}
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm sm:text-base md:text-lg text-white/90 font-normal leading-relaxed max-w-xl mx-auto mb-8 sm:mb-10 px-2"
        >
          {resume.description}
        </motion.p>

        {/* Download button */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center justify-center"
        >
          <a
            href={resolveAsset(resume.resumeUrl)}
            download={resume.fileName}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-white text-neutral-700 hover:text-black font-semibold text-sm sm:text-base px-8 sm:px-10 py-3 sm:py-3.5 rounded-lg shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer min-w-[140px]"
          >
            <Download size={16} className="shrink-0" />
            <span>{resume.buttonText}</span>
          </a>
        </motion.div>

      </div>
    </section>
  );
};
