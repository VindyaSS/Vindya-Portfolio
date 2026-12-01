import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowDownRight, User } from 'lucide-react';
import {
  FaGithub,
  FaLinkedinIn,
  FaFacebookF,
  FaEnvelope,
  FaWhatsapp
} from 'react-icons/fa';
import { portfolioData, resolveAsset } from '../../data/portfolio';

export const Hero: React.FC = () => {
  const { personal, socialLinks } = portfolioData;
  const [imageError, setImageError] = useState(false);
  const heroImg = resolveAsset(personal.heroImage);

  const getSocialUrl = (name: string) =>
    socialLinks.find((s) => s.name.toLowerCase() === name.toLowerCase())?.url || '#';

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-white lg:bg-[#c0c1c5] flex flex-col justify-between overflow-hidden"
    >
      {/* ── MOBILE & TABLET STUDIO PORTRAIT BANNER (clean, unobstructed, below fixed navbar) ── */}
      <div className="lg:hidden relative w-full pt-16 sm:pt-[68px] bg-[#c0c1c5] overflow-hidden">
        <div className="relative flex justify-center items-end pt-4 sm:pt-6 px-4">
          {!imageError ? (
            <div className="relative h-[250px] sm:h-[310px] md:h-[350px] aspect-[4/5] flex items-end justify-center">
              <img
                src={heroImg}
                alt={personal.name}
                onError={() => setImageError(true)}
                className="w-full h-full object-contain object-bottom select-none filter contrast-[1.03] brightness-[1.01]"
              />
              {/* Seamless studio-matched edge blends */}
              <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#c0c1c5] to-transparent pointer-events-none" />
              <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#c0c1c5] to-transparent pointer-events-none" />
              <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#c0c1c5] to-transparent pointer-events-none" />
            </div>
          ) : (
            <div className="h-[220px] flex flex-col items-center justify-center text-neutral-600 p-6 text-center">
              <User size={44} className="mb-3 text-neutral-500" />
              <p className="font-display font-bold text-xs uppercase tracking-widest text-neutral-800">Profile Photo</p>
              <p className="text-[11px] text-neutral-600 mt-1">Place image at public/images/profile2.png</p>
            </div>
          )}
        </div>
        {/* Olive accent bar separating portrait from content */}
        <div className="relative z-10 h-1 w-full bg-gradient-to-r from-[#8e9c78] via-[#8e9c78]/70 to-neutral-200" />
      </div>

      {/* ── DESKTOP RIGHT STUDIO PORTRAIT CANVAS (seamless #c0c1c5 studio backdrop) ── */}
      <div className="hidden lg:flex absolute inset-y-0 right-0 w-[58%] xl:w-[56%] z-0 overflow-hidden bg-[#c0c1c5] items-end justify-center pt-20 pb-10 pl-8 xl:pl-14">
        {!imageError ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 h-full max-h-[680px] aspect-[4/5] flex items-end justify-center"
          >
            <div className="relative w-full h-full">
              <img
                src={heroImg}
                alt={personal.name}
                onError={() => setImageError(true)}
                className="w-full h-full object-contain object-bottom select-none filter contrast-[1.03] brightness-[1.01]"
              />
              {/* Seamless studio-matched feathering on top, left, and right edges */}
              <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#c0c1c5] to-transparent pointer-events-none" />
              <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#c0c1c5] to-transparent pointer-events-none" />
              <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#c0c1c5] to-transparent pointer-events-none" />
            </div>
          </motion.div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-neutral-600 p-8 text-center bg-[#c0c1c5]">
            <User size={54} className="mb-4 text-neutral-500" />
            <p className="font-display font-bold text-xs uppercase tracking-widest text-neutral-900">Profile Photo</p>
            <p className="text-[11px] text-neutral-600 mt-1">Place image at public/images/profile2.png</p>
          </div>
        )}
      </div>

      {/* ── DESKTOP SVG CHEVRON ── */}
      <svg
        className="hidden lg:block absolute inset-0 w-full h-full z-10 pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 1000 1000"
        aria-hidden="true"
      >
        <defs>
          <filter id="chevron-drop-shadow" x="-5%" y="-5%" width="125%" height="115%">
            <feDropShadow dx="10" dy="0" stdDeviation="14" floodColor="#000000" floodOpacity="0.16" />
          </filter>
        </defs>
        <polygon points="0,0 385,0 455,500 385,1000 0,1000" fill="#ffffff" filter="url(#chevron-drop-shadow)" />
        <polyline points="385,0 455,500 385,1000" fill="none" stroke="#e5e5e5" strokeWidth="1.5" />
      </svg>

      {/* ── MAIN CONTENT ── */}
      <div className="relative z-20 w-full flex-1 flex flex-col justify-center bg-white lg:bg-transparent">
        <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 items-center py-8 sm:py-10 lg:pt-28 lg:pb-16">

          {/* ── HERO INTRO & CTA COLUMN ── */}
          <div className="lg:col-span-6 xl:col-span-5 text-black">
            <div className="max-w-md mx-auto lg:mx-0 text-center lg:text-left">

              {/* Name monogram */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="mb-2 flex items-center justify-center lg:justify-start gap-2.5"
              >
                <span className="w-5 h-[2px] bg-[#8e9c78] hidden lg:inline-block" />
                <span className="text-xs font-bold tracking-[0.24em] uppercase text-neutral-500 font-display">
                  {personal.name}
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl sm:text-5xl lg:text-[54px] font-black font-display tracking-tight leading-[1.05] mb-4 sm:mb-5"
              >
                <span className="text-[#8e9c78] block">{personal.titleAccent || 'Full Stack'}</span>
                <span className="text-black block">{personal.titleMain || 'Developer'}</span>
              </motion.h1>

              {/* Tagline 1 */}
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-lg sm:text-2xl font-bold font-display mb-1 text-neutral-900"
              >
                {personal.tagline1 || 'Passionate Programmer'}
              </motion.p>

              {/* Tagline 2 */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm sm:text-lg font-display mb-6 sm:mb-7 text-neutral-600"
              >
                {personal.tagline2 || 'Computer Science Undergraduate'}
              </motion.p>

              {/* Social icons */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center justify-center lg:justify-start gap-5 text-xl sm:text-2xl mb-7 sm:mb-8 text-neutral-900"
              >
                <a href={getSocialUrl('github')} target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile" className="hover:text-[#8e9c78] hover:-translate-y-0.5 transition-all">
                  <FaGithub />
                </a>
                <a href={getSocialUrl('linkedin')} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="hover:text-[#8e9c78] hover:-translate-y-0.5 transition-all">
                  <FaLinkedinIn />
                </a>
                <a href={getSocialUrl('facebook')} target="_blank" rel="noopener noreferrer" aria-label="Facebook Profile" className="hover:text-[#8e9c78] hover:-translate-y-0.5 transition-all">
                  <FaFacebookF />
                </a>
                <a href={getSocialUrl('email')} aria-label="Email Address" className="hover:text-[#8e9c78] hover:-translate-y-0.5 transition-all">
                  <FaEnvelope />
                </a>
                <a href={getSocialUrl('whatsapp')} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Contact" className="hover:text-[#8e9c78] hover:-translate-y-0.5 transition-all">
                  <FaWhatsapp />
                </a>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4"
              >
                <motion.a
                  href="#projects"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 sm:px-7 py-3 bg-[#8e9c78] text-white font-display text-xs font-bold uppercase tracking-[0.2em] border border-[#8e9c78] hover:bg-[#7a8768] hover:border-[#7a8768] transition-all shadow-sm flex items-center justify-center gap-2 group cursor-pointer rounded-sm"
                >
                  <span>View Projects</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </motion.a>

                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 sm:px-7 py-3 bg-transparent text-black font-display text-xs font-bold uppercase tracking-[0.2em] border-2 border-black hover:bg-black hover:text-white transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer rounded-sm"
                >
                  <span>Contact Me</span>
                </motion.a>
              </motion.div>

            </div>
          </div>

          {/* Desktop spacer over studio portrait */}
          <div className="hidden lg:block lg:col-span-6 xl:col-span-7" />
        </div>
      </div>

      {/* ── BOTTOM INFO STRIP ── */}
      <div className="relative z-20 w-full bg-[#141414] border-t border-neutral-800 text-white py-3 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center sm:items-center justify-between gap-2 text-xs text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#8e9c78] rounded-full shrink-0" />
            <span className="text-neutral-300 font-medium tracking-wide text-[11px] sm:text-xs">
              {personal.education.degree} • {personal.education.institution}
            </span>
          </div>
          <a
            href="#about"
            className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-400 hover:text-white transition-colors group shrink-0"
          >
            <span>Learn More About Me</span>
            <ArrowDownRight size={12} className="group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};
