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
      className="relative min-h-screen bg-[#141414] flex flex-col justify-between overflow-hidden"
    >
      {/* ── MOBILE PORTRAIT BG (shows on small screens) ── */}
      <div className="lg:hidden absolute inset-0 z-0">
        {!imageError ? (
          <div className="relative w-full h-full overflow-hidden">
            <img
              src={heroImg}
              alt={personal.name}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover object-[52%_15%]"
            />
            {/* Heavy dark overlay for text legibility on mobile */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80 pointer-events-none" />
            {/* Bottom strip fade */}
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/90 to-transparent pointer-events-none" />
          </div>
        ) : (
          <div className="w-full h-full bg-[#141414]" />
        )}
      </div>

      {/* ── DESKTOP RIGHT AMBIENT CANVAS ── */}
      <div
        className="hidden lg:block absolute inset-y-0 right-0 w-[64%] xl:w-[60%] z-0 overflow-hidden bg-[#141414] pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] h-[460px] rounded-full bg-[#8e9c78]/10 blur-3xl" />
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
            <feDropShadow dx="8" dy="0" stdDeviation="12" floodColor="#000000" floodOpacity="0.28" />
          </filter>
        </defs>
        <polygon points="0,0 365,0 440,480 365,1000 0,1000" fill="#ffffff" filter="url(#chevron-drop-shadow)" />
        <polyline points="365,0 440,480 365,1000" fill="none" stroke="#d8d8d8" strokeWidth="1.5" />
      </svg>

      {/* ── MAIN CONTENT ── */}
      <div className="relative z-20 w-full flex-1 flex flex-col justify-center">
        <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 items-center pt-24 sm:pt-28 pb-10 lg:py-20">

          {/* ── TEXT CARD ──
              Mobile: white text on dark overlay (no white card bg)
              Desktop: opaque white panel via lg:bg-transparent inside white chevron */}
          <div className="lg:col-span-6 xl:col-span-5 lg:bg-transparent text-white lg:text-black">
            <div className="max-w-sm sm:max-w-md">

              {/* Name monogram */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="mb-1"
              >
                <span className="text-xs font-bold tracking-[0.22em] uppercase text-neutral-300 lg:text-neutral-500 font-display">
                  {personal.name}
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl sm:text-5xl lg:text-[56px] font-black font-display tracking-tight leading-[1.05] mb-5"
              >
                <span className="text-[#8e9c78] block">{personal.titleAccent || 'Full Stack'}</span>
                <span className="text-white lg:text-black block">{personal.titleMain || 'Developer'}</span>
              </motion.h1>

              {/* Tagline 1 */}
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-xl sm:text-2xl font-bold font-display mb-1.5 text-white lg:text-neutral-900"
              >
                {personal.tagline1 || 'Passionate Programmer'}
              </motion.p>

              {/* Tagline 2 */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-lg font-display mb-7 text-neutral-300 lg:text-neutral-700"
              >
                {personal.tagline2 || 'Computer Science Undergraduate'}
              </motion.p>

              {/* Social icons */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-5 text-2xl mb-8 text-white lg:text-neutral-900"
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
                className="flex flex-wrap items-center gap-3 sm:gap-4"
              >
                <motion.a
                  href="#projects"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 sm:px-7 py-3 bg-[#8e9c78] text-white font-display text-xs font-bold uppercase tracking-[0.2em] border border-[#8e9c78] hover:bg-[#7a8768] hover:border-[#7a8768] transition-all shadow-sm flex items-center gap-2 group cursor-pointer rounded-sm"
                >
                  <span>View Projects</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </motion.a>

                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 sm:px-7 py-3 bg-transparent text-white font-display text-xs font-bold uppercase tracking-[0.2em] border-2 border-white/70 hover:bg-white hover:text-black transition-all shadow-xs flex items-center gap-2 cursor-pointer rounded-sm lg:border-black lg:text-black lg:hover:bg-black lg:hover:text-white"
                >
                  <span>Contact Me</span>
                </motion.a>
              </motion.div>

            </div>
          </div>

          {/* ── DESKTOP FRAMED PORTRAIT (sized to native resolution to avoid upscaling blur) ── */}
          <div className="hidden lg:flex lg:col-span-6 xl:col-span-7 items-center justify-center lg:pl-10 xl:pl-14">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Subtle olive offset accent frame */}
              <div
                className="absolute top-4 left-4 w-[305px] xl:w-[340px] aspect-square rounded-2xl border border-[#8e9c78]/40 bg-[#8e9c78]/10 pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10 w-[305px] xl:w-[340px] aspect-square rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-neutral-900">
                {!imageError ? (
                  <img
                    src={heroImg}
                    alt={personal.name}
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-center scale-[1.03] filter contrast-[1.04] brightness-[1.02]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-neutral-400 p-8 text-center bg-[#1a1a1a]">
                    <User size={54} className="mb-4 text-neutral-500" />
                    <p className="font-display font-bold text-xs uppercase tracking-widest text-white">Profile Photo</p>
                    <p className="text-[11px] text-neutral-500 mt-1">Place image at public/images/profile2.jpeg</p>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-1.5 bg-[#8e9c78]" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── BOTTOM INFO STRIP ── */}
      <div className="relative z-20 w-full bg-black/85 backdrop-blur-md border-t border-neutral-800 text-white py-3 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#8e9c78] rounded-full shrink-0" />
            <span className="text-neutral-300 font-medium tracking-wide text-[11px] sm:text-xs">
              {personal.education.degree} • {personal.education.institution}
            </span>
          </div>
          <a
            href="#about"
            className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-400 hover:text-white transition-colors group"
          >
            <span>Learn More About Me</span>
            <ArrowDownRight size={12} className="group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};
