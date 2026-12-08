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
  const { title, skills, groups } = category;

  /** Grouped layout: titled sub-sections, each a 2-column icon grid, split by thin dividers. */
  const renderGroups = () => (
    <div className="w-full flex flex-col">
      {groups!.map((group, gIdx) => (
        <div
          key={group.title}
          className={gIdx > 0 ? 'mt-6 pt-6 sm:mt-7 sm:pt-7 border-t border-neutral-200/80' : ''}
        >
          <h4 className="font-display font-semibold text-sm sm:text-base text-neutral-900 text-center mb-4 sm:mb-5 select-none">
            {group.title}
          </h4>
          <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-y-6 justify-items-center">
            {group.skills.map((skill) => (
              <div
                key={skill.name}
                className="group flex flex-col items-center text-center min-w-0 w-full max-w-[140px]"
              >
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="w-11 h-11 sm:w-14 sm:h-14 flex items-center justify-center mb-2"
                >
                  <TechnologyIcon iconId={skill.iconId} size={46} className="max-w-full max-h-full" />
                </motion.div>
                <span className="text-xs sm:text-sm text-neutral-700 font-medium leading-tight transition-colors group-hover:text-neutral-900">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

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
      {/* Category heading (grouped cards use their sub-section titles instead) */}
      {groups ? (
        <h3 className="sr-only">{title}</h3>
      ) : (
        <h3 className="font-display font-bold text-base sm:text-xl text-neutral-900 tracking-tight text-center mb-4 sm:mb-8 select-none">
          {title}
        </h3>
      )}

      {/* Icons */}
      <div className="flex-1 flex items-center justify-center w-full">
        {groups ? (
          renderGroups()
        ) : (
          <>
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
          </>
        )}
      </div>
    </motion.div>
  );
};
