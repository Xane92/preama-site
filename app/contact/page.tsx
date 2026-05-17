"use client";

import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import siteConfig from "@/data/siteConfig";

// ── animation primitives ─────────────────────────────────────────────────────

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
};

const vp = { once: true, amount: 0.15 };

// ── shared input class ────────────────────────────────────────────────────────

const inputCls =
  "w-full border border-warm-brown/25 rounded-xl px-4 py-3 bg-white font-dm-sans text-sm text-charcoal placeholder:text-warm-brown/35 focus:outline-none focus:ring-2 focus:ring-soft-gold/40 focus:border-soft-gold transition-colors duration-200";

// ── page ──────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thanks! Your message has been received. I'll get back to you soon.");
    setForm({ name: "", email: "", service: "", message: "" });
  };

  return (
    <>
      {/* ──────────────────── HERO ──────────────────── */}
      <section className="py-20 md:py-36 px-4 bg-warm-cream text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-2xl mx-auto"
        >
          <motion.p
            variants={fadeUp}
            className="font-dm-sans text-xs font-semibold tracking-[0.25em] uppercase text-terracotta mb-6"
          >
            Contact
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-charcoal leading-tight"
          >
            Let&apos;s Create Together
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="font-dm-sans text-base md:text-lg text-warm-brown/75 mt-6 leading-relaxed"
          >
            Whether it&apos;s a meal, a video, or a vision — I&apos;d love to
            hear from you.
          </motion.p>
        </motion.div>
      </section>

      {/* ──────────────── TWO-COLUMN LAYOUT ──────────────── */}
      <section className="py-16 md:py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24">

            {/* ── Direct contact — first on mobile ── */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={vp}
              variants={stagger}
              className="order-1 lg:order-2 flex flex-col gap-10"
            >
              <motion.div variants={fadeUp}>
                <h2 className="font-playfair text-2xl md:text-3xl font-bold text-charcoal mb-8">
                  Or Reach Out Directly
                </h2>

                {/* WhatsApp — primary CTA */}
                <a
                  href={siteConfig.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-[#25D366] text-white font-dm-sans font-semibold px-6 py-4 rounded-xl hover:bg-[#1fb855] transition-colors duration-300 w-full shadow-md shadow-[#25D366]/20"
                >
                  <WhatsAppIcon />
                  Chat on WhatsApp
                </a>
              </motion.div>

              {/* Phone */}
              <motion.div variants={fadeUp} className="flex flex-col gap-6">
                <ContactRow
                  href={`tel:${siteConfig.phone}`}
                  label={siteConfig.phone}
                  icon={<PhoneIcon />}
                />

                {/* Email */}
                <ContactRow
                  href={`mailto:${siteConfig.email}`}
                  label={siteConfig.email}
                  icon={<MailIcon />}
                />
              </motion.div>

              {/* Social */}
              <motion.div variants={fadeUp}>
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.2em] text-warm-brown/50 mb-5">
                  Follow Along
                </p>
                <div className="flex gap-3">
                  <SocialButton label="Instagram" href={siteConfig.instagram}>
                    <InstagramIcon />
                  </SocialButton>
                  <SocialButton label="TikTok" href={siteConfig.tiktok}>
                    <TikTokIcon />
                  </SocialButton>
                </div>
              </motion.div>
            </motion.div>

            {/* ── Contact form — second on mobile ── */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={vp}
              variants={stagger}
              className="order-2 lg:order-1"
            >
              <motion.h2
                variants={fadeUp}
                className="font-playfair text-2xl md:text-3xl font-bold text-charcoal mb-8"
              >
                Send a Message
              </motion.h2>

              <motion.form
                variants={stagger}
                onSubmit={handleSubmit}
                className="flex flex-col gap-5"
              >
                {/* Name */}
                <motion.div variants={fadeUp} className="flex flex-col gap-1.5">
                  <label className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-warm-brown/60">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    className={inputCls}
                  />
                </motion.div>

                {/* Email */}
                <motion.div variants={fadeUp} className="flex flex-col gap-1.5">
                  <label className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-warm-brown/60">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    className={inputCls}
                  />
                </motion.div>

                {/* Service Interest */}
                <motion.div variants={fadeUp} className="flex flex-col gap-1.5">
                  <label className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-warm-brown/60">
                    Service Interest
                  </label>
                  <div className="relative">
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className={`${inputCls} appearance-none cursor-pointer pr-10`}
                    >
                      <option value="" disabled>
                        Select a service…
                      </option>
                      <option value="culinary">Culinary Services</option>
                      <option value="video">Video Editing &amp; Videography</option>
                      <option value="support">Creator &amp; Brand Support</option>
                      <option value="preama">Preama Bites / Catering</option>
                      <option value="other">Other</option>
                    </select>
                    {/* Custom chevron */}
                    <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-warm-brown/40">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-4 h-4"
                      >
                        <path d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </motion.div>

                {/* Message */}
                <motion.div variants={fadeUp} className="flex flex-col gap-1.5">
                  <label className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-warm-brown/60">
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about your project…"
                    value={form.message}
                    onChange={handleChange}
                    className={`${inputCls} resize-none`}
                  />
                </motion.div>

                {/* Submit */}
                <motion.div variants={fadeUp} className="pt-1">
                  <button
                    type="submit"
                    className="w-full bg-terracotta text-white font-dm-sans font-semibold px-8 py-4 rounded-xl hover:bg-warm-brown transition-colors duration-300"
                  >
                    Send Message
                  </button>
                </motion.div>
              </motion.form>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
}

// ── sub-components ────────────────────────────────────────────────────────────

function ContactRow({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="flex items-center gap-4 group w-fit"
    >
      <div className="w-11 h-11 rounded-full bg-warm-cream border border-warm-brown/15 flex items-center justify-center text-warm-brown group-hover:text-terracotta group-hover:border-terracotta/30 transition-colors duration-200 shrink-0">
        {icon}
      </div>
      <span className="font-dm-sans text-base text-warm-brown group-hover:text-terracotta transition-colors duration-200">
        {label}
      </span>
    </a>
  );
}

function SocialButton({
  label,
  href,
  children,
}: {
  label: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="w-11 h-11 rounded-full border border-warm-brown/20 flex items-center justify-center text-warm-brown hover:border-terracotta hover:text-terracotta hover:bg-terracotta/5 transition-colors duration-200"
    >
      {children}
    </a>
  );
}

// ── icons ─────────────────────────────────────────────────────────────────────

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
    >
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 015.13 12.8a19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.2 8.2 0 004.79 1.53V6.77a4.85 4.85 0 01-1.02-.08z" />
    </svg>
  );
}
