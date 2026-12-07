import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, CalendarDays } from 'lucide-react';
import { ProjectItem } from '../../../data/portfolio';
import { TechnologyBadge } from './TechnologyBadge';

interface ProjectCardProps {
  project: ProjectItem;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const {
    title,
    description,
    technologies,
    githubUrl,
    liveUrl,
    period,
    contribution,
    accentColor,
  } = project;

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="bg-[#F8F9FA] border border-neutral-200/70 rounded-xl p-4 sm:p-6 md:p-7 shadow-xs hover:shadow-md transition-all duration-300 w-full min-w-0"
    >
      {/* Time period */}
      {period && (
        <div
          className="inline-flex items-center gap-1.5 mb-3 px-2.5 py-1 rounded-full bg-white border text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] font-display"
          style={{ color: accentColor.text, borderColor: `${accentColor.border}66` }}
        >
          <CalendarDays size={12} aria-hidden="true" />
          <span>{period}</span>
        </div>
      )}

      {/* Title */}
      <h3 className="text-base sm:text-lg md:text-xl font-bold font-display text-neutral-900 tracking-tight mb-2 leading-snug">
        {title}
      </h3>

      {/* Description */}
      <p className="text-xs sm:text-sm md:text-[15px] text-neutral-600 leading-relaxed font-normal mb-4">
        {description}
      </p>

      {/* My contribution */}
      {contribution && (
        <div
          className="mb-5 rounded-lg bg-white border border-neutral-200/80 border-l-4 p-3.5 sm:p-4"
          style={{ borderLeftColor: accentColor.bg }}
        >
          <p
            className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] font-display mb-1.5"
            style={{ color: accentColor.text }}
          >
            My Contribution
          </p>
          <p className="text-xs sm:text-sm md:text-[15px] text-neutral-700 leading-relaxed">
            {contribution}
          </p>
        </div>
      )}

      {/* Skills */}
      <div className={contribution ? 'pt-4 border-t border-neutral-200/80' : ''}>
        {contribution && (
          <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-400 font-display mb-2.5">
            Skills &amp; Tools
          </p>
        )}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 items-center">
          {technologies.map((tech) => (
            <TechnologyBadge key={tech} technology={tech} />
          ))}
        </div>
      </div>

      {/* GitHub / live links (last) */}
      {(githubUrl || liveUrl) && (
        <div className="flex flex-wrap items-center gap-2 mt-5">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} GitHub Repository`}
              className="inline-flex items-center justify-center gap-2 text-xs font-semibold px-4 py-2 rounded-md bg-black text-white hover:bg-neutral-800 transition-colors w-full sm:w-auto"
            >
              <Github size={14} />
              <span>View on GitHub</span>
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} Live Demo`}
              className="inline-flex items-center justify-center gap-2 text-xs font-semibold px-4 py-2 rounded-md bg-white border border-neutral-300 text-neutral-800 hover:border-black transition-colors w-full sm:w-auto"
            >
              <ExternalLink size={14} />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      )}
    </motion.div>
  );
};
