import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Phone, Mail, ExternalLink, AlertCircle, CheckCircle2 } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { portfolioData } from '../../data/portfolio';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const Contact: React.FC = () => {
  const { contact } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    const trimmedName    = formData.name.trim();
    const trimmedEmail   = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();
    if (!trimmedName)    newErrors.name    = 'Please enter your name.';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail)        newErrors.email = 'Please enter your email address.';
    else if (!emailRegex.test(trimmedEmail)) newErrors.email = 'Please enter a valid email address.';
    if (!trimmedSubject) newErrors.subject = 'Please enter a subject.';
    if (!trimmedMessage) newErrors.message = 'Please enter your message.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    const name    = formData.name.trim();
    const email   = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    const whatsappText = `Hello Vindya,\nI am contacting you through your portfolio website.\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage:\n${message}`;
    const whatsappUrl  = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;

    setSubmittedUrl(whatsappUrl);
    const newWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
      console.warn('Popup blocked, fallback link available in UI.');
    }
  };

  /* Shared input class builder */
  const inputClass = (hasError?: string) =>
    `w-full bg-white px-4 py-3 text-sm text-neutral-800 rounded-lg border transition-all duration-200 outline-none placeholder:text-neutral-400 ${
      hasError
        ? 'border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-400'
        : 'border-[#ADB394] focus:border-[#8e9573] focus:ring-1 focus:ring-[#ADB394]'
    }`;

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12 bg-white text-neutral-900 border-t border-neutral-100"
    >
      <div className="max-w-6xl mx-auto">

        {/* ── HEADING ── */}
        <div className="text-center mb-10 sm:mb-14 lg:mb-20">
          <motion.span
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block text-xs font-bold tracking-[0.28em] uppercase text-[#ADB394] font-display"
          >
            {contact.badge}
          </motion.span>
          <motion.h2
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-neutral-900 tracking-tight mt-2"
          >
            {contact.heading}
          </motion.h2>
        </div>

        {/* ── TWO-COLUMN LAYOUT ──
            Mobile: stacked (form first, details below)
            lg: side-by-side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">

          {/* ── FORM COLUMN ── */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-[#F7F8FA] border border-neutral-200/80 rounded-2xl p-5 sm:p-8 lg:p-10 shadow-xs"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">

              {/* Row 1: Name + Email — stacked on xs, side-by-side on sm+ */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-neutral-700 mb-1.5">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text" id="contact-name" name="name"
                    value={formData.name} onChange={handleChange}
                    autoComplete="name" placeholder="Your Name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                    className={inputClass(errors.name)}
                  />
                  {errors.name && (
                    <p id="err-name" className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                      <AlertCircle size={12} className="shrink-0" /><span>{errors.name}</span>
                    </p>
                  )}
                </div>
                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-neutral-700 mb-1.5">
                    Your Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email" id="contact-email" name="email"
                    value={formData.email} onChange={handleChange}
                    autoComplete="email" placeholder="Your Email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                    className={inputClass(errors.email)}
                  />
                  {errors.email && (
                    <p id="err-email" className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                      <AlertCircle size={12} className="shrink-0" /><span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-neutral-700 mb-1.5">
                  Subject <span className="text-red-500">*</span>
                </label>
                <input
                  type="text" id="contact-subject" name="subject"
                  value={formData.subject} onChange={handleChange}
                  placeholder="Subject"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'err-subject' : undefined}
                  className={inputClass(errors.subject)}
                />
                {errors.subject && (
                  <p id="err-subject" className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                    <AlertCircle size={12} className="shrink-0" /><span>{errors.subject}</span>
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-neutral-700 mb-1.5">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="contact-message" name="message"
                  value={formData.message} onChange={handleChange}
                  placeholder="Message" rows={6}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'err-message' : undefined}
                  className={`${inputClass(errors.message)} resize-y min-h-[140px] sm:min-h-[180px] max-h-[320px]`}
                />
                {errors.message && (
                  <p id="err-message" className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                    <AlertCircle size={12} className="shrink-0" /><span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Submit */}
              <div className="pt-1">
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#ADB394] hover:bg-[#979d7e] active:scale-[0.98] text-white font-medium text-sm px-8 py-3 rounded-lg transition-all duration-200 cursor-pointer shadow-xs hover:shadow-md hover:-translate-y-0.5 inline-flex items-center justify-center"
                >
                  Send Message
                </button>
              </div>

              {/* WhatsApp fallback */}
              {submittedUrl && (
                <div className="mt-3 p-4 rounded-xl bg-white border border-[#ADB394]/40 flex items-start gap-3 text-xs sm:text-sm text-neutral-700">
                  <CheckCircle2 size={18} className="text-[#8e9573] shrink-0 mt-0.5" />
                  <div className="flex-1 space-y-1 min-w-0">
                    <p className="font-medium text-neutral-900">WhatsApp chat opened with your message prefilled!</p>
                    <p className="text-neutral-600 text-xs leading-relaxed">
                      Please confirm and send the message in WhatsApp.{' '}
                      <a href={submittedUrl} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#6b7352] hover:underline font-semibold break-all">
                        Click here if WhatsApp didn't open automatically
                        <ExternalLink size={12} className="shrink-0" />
                      </a>
                    </p>
                  </div>
                </div>
              )}
            </form>
          </motion.div>

          {/* ── CONTACT DETAILS COLUMN ──
              Mobile: appears below form, 2×2 grid for compactness
              lg: single column stacked to the right */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 sm:gap-6 lg:gap-7 lg:pt-4"
          >
            {/* Phone */}
            <ContactRow
              icon={<Phone size={22} className="stroke-[2.2]" />}
              label="Phone"
              href={`tel:${contact.phoneTel}`}
              text={contact.phoneDisplay}
            />
            {/* Email */}
            <ContactRow
              icon={<Mail size={22} className="stroke-[2.2]" />}
              label="Email"
              href={`mailto:${contact.email}`}
              text={contact.email}
              breakAll
            />
            {/* GitHub */}
            <ContactRow
              icon={<FaGithub size={22} />}
              label="GitHub"
              href={contact.githubUrl}
              text={contact.githubDisplay}
              external
            />
            {/* LinkedIn */}
            <ContactRow
              icon={<FaLinkedinIn size={20} />}
              label="LinkedIn"
              href={contact.linkedinUrl}
              text={contact.linkedinDisplay}
              external
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

/* ── Helper sub-component for each contact row ── */
interface ContactRowProps {
  icon: React.ReactNode;
  label: string;
  href: string;
  text: string;
  external?: boolean;
  breakAll?: boolean;
}
const ContactRow: React.FC<ContactRowProps> = ({ icon, label, href, text, external, breakAll }) => (
  <div className="flex items-center gap-3 sm:gap-4 group">
    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#ADB394] flex items-center justify-center text-white shrink-0 shadow-xs group-hover:scale-105 transition-transform duration-200">
      {icon}
    </div>
    <div className="min-w-0">
      <h4 className="font-bold text-neutral-900 font-display text-sm sm:text-base mb-0.5">{label}:</h4>
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className={`text-neutral-600 hover:text-black transition-colors text-xs sm:text-sm font-normal inline-flex items-center gap-1.5 ${breakAll ? 'break-all' : ''}`}
      >
        <span>{text}</span>
        {external && <ExternalLink size={11} className="text-neutral-400 group-hover:text-black shrink-0" />}
      </a>
    </div>
  </div>
);
