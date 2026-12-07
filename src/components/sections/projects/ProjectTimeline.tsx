import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Flower2, Car, Dumbbell, Wallet, BookOpen } from 'lucide-react';
import { ProjectItem } from '../../../data/portfolio';
import { ProjectCard } from './ProjectCard';

interface ProjectTimelineProps {
  projects: ProjectItem[];
}

export const ProjectTimeline: React.FC<ProjectTimelineProps> = ({ projects }) => {
  const renderIcon = (iconType: ProjectItem['icon']) => {
    const size = 16;
    switch (iconType) {
      case 'briefcase': return <Briefcase size={size} />;
      case 'flower':  return <Flower2  size={size} />;
      case 'car':     return <Car      size={size} />;
      case 'dumbbell':return <Dumbbell size={size} />;
      case 'wallet':  return <Wallet   size={size} />;
      case 'book':    return <BookOpen size={size} />;
      default:        return <Flower2  size={size} />;
    }
  };

  return (
    <div className="relative w-full">
      {/* Vertical timeline line — tighter on mobile */}
      <div
        className="absolute left-4 sm:left-5 top-6 bottom-6 w-[2px] bg-neutral-200"
        aria-hidden="true"
      />

      <div className="space-y-6 sm:space-y-8 relative">
        {projects.map((project, index) => (
          <div key={project.id} className="relative flex items-start group">

            {/* Circular icon — slightly smaller on mobile */}
            <div className="relative z-10 flex-shrink-0 pt-5">
              <motion.div
                initial={{ scale: 0.75, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.12 }}
                style={{ backgroundColor: project.accentColor.bg }}
                className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-white ring-4 ring-white shadow-xs transition-transform cursor-pointer"
                aria-label={`${project.title} icon indicator`}
              >
                {renderIcon(project.icon)}
              </motion.div>
            </div>

            {/* Card — reduced left margin on mobile */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 ml-3 sm:ml-5 md:ml-8"
            >
              <ProjectCard project={project} />
            </motion.div>

          </div>
        ))}
      </div>
    </div>
  );
};
