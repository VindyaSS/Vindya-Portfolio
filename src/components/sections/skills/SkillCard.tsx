import React from 'react';
import { motion } from 'motion/react';
import { SkillCategoryGroup, SkillTechnology } from '../../../data/portfolio';
import { TechnologyIcon } from '../../ui/SkillIcons';
import { SkillItem } from './SkillItem';

interface SkillCardProps {
  category: SkillCategoryGroup;
  index: number;
}

const renderDividerRow = (items: SkillTechnology[], rowPadding = '') => (
  <div className={`flex flex-wrap justify-center items-center w-full ${rowPadding}`}>
    {items.map((skill, idx) => (
      <SkillItem key={skill.name} skill={skill} showDivider={idx < items.length - 1} />
    ))}
  </div>
);

export const SkillCard: React.FC<SkillCardProps> = ({ category, index }) => {
  const { title, skills } = category;

  /** Splits items into balanced horizontal rows with subtle dividers for sm+ viewports. */
  const renderSmRows = () => {
    if (skills.length <= 3) {
      return renderDividerRow(skills, 'py-4');
    }

    if (skills.length === 6 || skills.length === 7) {
      const splitIndex = skills.length === 7 ? 4 : 3;
      return (
        <div className="flex flex-col w-full gap-5 sm:gap-6 py-2">
          {renderDividerRow(skills.slice(0, splitIndex))}
          {renderDividerRow(skills.slice(splitIndex))}
        </div>
      );
    }

    return renderDividerRow(skills, 'py-2');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-xl sm:rounded-2xl border border-neutral-100/90 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.1)] transition-all duration-300 p-5 sm:p-8 flex flex-col justify-between h-full"
    >
      {/* Category heading */}
      <h3 className="font-display font-bold text-base sm:text-xl text-neutral-900 tracking-tight text-center mb-4 sm:mb-8 select-none">
        {title}
      </h3>

      {/* Icons */}
      <div className="flex-1 flex items-center justify-center w-full">
        {/* XS only: centered flex-wrap grid without horizontal overflow */}
        <div className="flex sm:hidden flex-wrap justify-center gap-y-4 gap-x-2 py-2 w-full">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="flex flex-col items-center justify-center px-2 py-1.5 basis-[84px] max-w-[112px] shrink-0"
            >
              <div className="w-10 h-10 flex items-center justify-center mb-2">
                <TechnologyIcon iconId={skill.iconId} size={38} />
              </div>
              <span className="text-[11px] text-neutral-600 font-medium text-center leading-tight">
                {skill.name}
              </span>
            </div>
          ))}
        </div>

        {/* SM+ : original divider-row layout */}
        <div className="hidden sm:flex flex-col w-full">
          {renderSmRows()}
        </div>
      </div>
    </motion.div>
  );
};
