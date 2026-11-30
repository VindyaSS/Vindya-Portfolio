import React from 'react';
import { motion } from 'motion/react';
import { SkillCategoryGroup } from '../../../data/portfolio';
import { SkillItem } from './SkillItem';

interface SkillCardProps {
  category: SkillCategoryGroup;
  index: number;
}

export const SkillCard: React.FC<SkillCardProps> = ({ category, index }) => {
  const { title, skills } = category;

  /**
   * On mobile (< sm) we render all icons in a wrapping flex-wrap grid so
   * they never overflow. On sm+ we keep the original divider-row layout.
   */
  const renderSkills = () => {
    // ── Mobile-first: simple wrap grid on xs ─────────────────────────────────
    // sm+ uses the original divider rows via hidden/sm:flex toggles below
    return (
      <>
        {/* ── XS only: plain centred flex-wrap, no dividers ── */}
        <div className="flex sm:hidden flex-wrap justify-center gap-y-3 gap-x-1 py-3 w-full">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="flex flex-col items-center justify-center px-2 py-2 min-w-[64px]"
            >
              <div className="w-10 h-10 flex items-center justify-center mb-2">
                {/* Re-use TechnologyIcon via dynamic import-free inline */}
                <SkillItemIcon iconId={skill.iconId} />
              </div>
              <span className="text-[10px] text-neutral-500 font-medium text-center leading-tight">
                {skill.name}
              </span>
            </div>
          ))}
        </div>

        {/* ── SM+ : original divider row layout ── */}
        <div className="hidden sm:flex flex-col w-full">
          {renderSmRows()}
        </div>
      </>
    );
  };

  /** Original divider-row logic preserved for sm+ screens */
  const renderSmRows = () => {
    if (skills.length === 1) {
      return (
        <div className="flex justify-center items-center py-4 w-full">
          <SkillItem skill={skills[0]} showDivider={false} />
        </div>
      );
    }
    if (skills.length <= 3) {
      return (
        <div className="flex flex-wrap justify-center items-center py-4 w-full">
          {skills.map((skill, idx) => (
            <SkillItem key={skill.name} skill={skill} showDivider={idx < skills.length - 1} />
          ))}
        </div>
      );
    }
    if (skills.length === 7) {
      const topRow = skills.slice(0, 4);
      const bottomRow = skills.slice(4);
      return (
        <div className="flex flex-col w-full gap-5 sm:gap-6 py-2">
          <div className="flex flex-wrap justify-center items-center w-full">
            {topRow.map((skill, idx) => (
              <SkillItem key={skill.name} skill={skill} showDivider={idx < topRow.length - 1} />
            ))}
          </div>
          <div className="flex flex-wrap justify-center items-center w-full">
            {bottomRow.map((skill, idx) => (
              <SkillItem key={skill.name} skill={skill} showDivider={idx < bottomRow.length - 1} />
            ))}
          </div>
        </div>
      );
    }
    if (skills.length === 6) {
      const topRow = skills.slice(0, 3);
      const bottomRow = skills.slice(3);
      return (
        <div className="flex flex-col w-full gap-5 sm:gap-6 py-2">
          <div className="flex flex-wrap justify-center items-center w-full">
            {topRow.map((skill, idx) => (
              <SkillItem key={skill.name} skill={skill} showDivider={idx < topRow.length - 1} />
            ))}
          </div>
          <div className="flex flex-wrap justify-center items-center w-full">
            {bottomRow.map((skill, idx) => (
              <SkillItem key={skill.name} skill={skill} showDivider={idx < bottomRow.length - 1} />
            ))}
          </div>
        </div>
      );
    }
    // Fallback
    return (
      <div className="flex flex-wrap justify-center items-center w-full py-2">
        {skills.map((skill, idx) => (
          <SkillItem key={skill.name} skill={skill} showDivider={idx < skills.length - 1} />
        ))}
      </div>
    );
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
        {renderSkills()}
      </div>
    </motion.div>
  );
};

/**
 * Thin inline icon shim — avoids re-importing SkillIcons in a loop.
 * We call the shared TechnologyIcon so we keep all existing SVGs.
 */
import { TechnologyIcon } from '../../ui/SkillIcons';
const SkillItemIcon: React.FC<{ iconId: string }> = ({ iconId }) => (
  <TechnologyIcon iconId={iconId} size={38} />
);
